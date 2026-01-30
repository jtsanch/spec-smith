import OpenAI from 'openai';
import 'dotenv/config';
import {AgentConfig, RunContext} from './schema';
import {buildPrompt} from './utils/buildPrompt';
import {extractJSON} from './utils/json';

export const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY!,
});

const MODEL = 'gpt-4.1-mini';
const COST_PER_1K_TOKENS = 0.002; // adjust if needed
const MAX_TOTAL_TOKENS = 20000;
const MAX_RETRIES = 2;

let totalTokens = 0;
let totalCost = 0;

if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not set');
}
export async function runAgent<T>(
    config: AgentConfig<T>,
    input: unknown,
    context: RunContext
): Promise<T> {
    let lastRawOutput = '';
    const contextSummary = {
        problem: context.clarified?.problem,
        entities: context.refinedArchitecture?.entities.map(e => e.name),
        endpoints: context.refinedArchitecture?.endpoints.map(e => e.path)
    };

    const basePrompt = buildPrompt(config, input, contextSummary);

    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
        const prompt = attempt === 1 ? basePrompt : buildRepairPrompt<T>(
            lastRawOutput,
            config
        );
        const res = await client.chat.completions.create({
            model: MODEL,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.2
        });

        const usage = res.usage?.total_tokens ?? 0;
        const cost = (usage / 1000) * COST_PER_1K_TOKENS;

        totalTokens += usage;
        totalCost += cost;

        console.log(
            `[${config.name}] tokens=${usage}, cost=$${cost.toFixed(4)}, total=$${totalCost.toFixed(4)}`
        );

        if (totalTokens > MAX_TOTAL_TOKENS) {
            throw new Error('Global token budget exceeded');
        }

        lastRawOutput = extractTextContent(res.choices[0].message.content!);
        try {
            const json = extractJSON(lastRawOutput);
            return config.schema.parse(JSON.parse(json));
        } catch (err) {
            if (attempt === MAX_RETRIES) {
                throw new Error(
                    `[${config.name}] failed after ${MAX_RETRIES} attempts:\n${lastRawOutput}`
                );
            }

            console.warn(`[${config.name}] invalid output, retrying (${attempt})…`);
        }
    }

    throw new Error('Unreachable');
}

function extractTextContent(content: any): string {
    if (typeof content === "string") return content;

    // Newer SDKs may return array of parts
    if (Array.isArray(content)) {
        return content
            .map((part) => {
                if (typeof part === "string") return part;
                if (part?.text) return part.text;
                return "";
            })
            .join("");
    }

    // Fallback
    if (content?.text) return content.text;
    console.log("Content is typeof :" + typeof content);
    throw new Error("Unsupported message content format");
}


function buildRepairPrompt<T>(
    badOutput: string,
    config: AgentConfig<T>
): string {
    return `
Your previous response was invalid.

It MUST match this schema:
${config.schema.toString()}

Here is your invalid output:
${badOutput}

Fix it so that it is:
- Valid JSON
- Matches the schema exactly
- Contains no markdown
- Contains no commentary

Return ONLY the corrected JSON.
`;
}
