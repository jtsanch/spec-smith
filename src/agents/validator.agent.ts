import { runAgent } from '../llm.js';
import {RunContext, ValidationSchema} from '../schema';

const ValidationJsonShape = `{
  "issues": string[],
  "approved": boolean,
}`;

export function runValidator(context: RunContext) {
    return runAgent(
        {
            name: 'validator',
            role: 'a senior backend engineer performing final validation',
            task: 'Check the architecture for internal consistency and completeness',
            responseType: 'an approval decision with any remaining issues',
            jsonShape: ValidationJsonShape,
            schema: ValidationSchema
        },
        context.architecture,
        context
    );
}
