import { runAgent } from '../llm.js';
import {CritiqueSchema, RunContext} from '../schema';
const CritiqueSpecShape = `{
  "issues": string[],
  "severity": enum["low","medium","high"]"
}`;

export function runCritic(context: RunContext) {
    return runAgent(
        {
            name: 'critic',
            role: 'a senior engineer performing a design review',
            task: 'Identify concrete problems, missing pieces, and risks in the architecture',
            responseType: 'a list of issues and a severity rating',
            jsonShape: CritiqueSpecShape,
            schema: CritiqueSchema
        },
        context.architecture,
        context
    );
}
