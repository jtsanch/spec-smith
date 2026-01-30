import {runAgent} from '../llm';
import {ClarifiedSpecSchema, RunContext} from '../schema';

const ClarifiedSpecShape = `{
  "problem": string,
  "users": string[],
  "coreFeatures": string[],
  "constraints": string[]
}
`;

export function runClarifier(context: RunContext) {
    return runAgent(
        {
            name: "clarifier",
            role: "a senior product engineer",
            task: `
Given a vague product idea, extract:
- the core problem being solved
- the target users
- the core features
- any important constraints

Do NOT describe the process.
Do NOT describe the tool.
Only extract the fields from the idea.
      `,
            responseType: "a clarified feature specification",
            jsonShape: ClarifiedSpecShape,
            schema: ClarifiedSpecSchema
        },
        context.idea,
        context
    );
}
