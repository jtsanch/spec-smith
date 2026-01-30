import {AgentConfig} from '../schema';

export function buildPrompt<T>(config: AgentConfig<T>, input: unknown, contextSummary: unknown): string {
    return `
You are ${config.role}.
Do this task: ${config.task}.

Input:
${JSON.stringify(input, null, 2)}

Project context:
${JSON.stringify(contextSummary, null, 2)}

Return: ${config.responseType}.
You must return a JSON object with exactly this shape:
${config.jsonShape}

Rules:
- Return ONLY valid JSON
- Do not use markdown
- Do not add commentary
`;
}
