import { runAgent } from '../llm.js';
import {ArchitectureSchema, RunContext} from '../schema';

const RefinedSpecSchema = `{
  "entities": [
    {
      "name": string,
      "fields": string[]
    }
  ],
  "endpoints": [
    {
      "method": string,
      "path": string,
      "description": string
    }
  ]
}`;

export function runRefiner(
    context: RunContext
) {
    return runAgent(
        {
            name: 'refiner',
            role: 'a senior backend engineer',
            task: 'Revise the architecture to address the critique while preserving the same structure',
            responseType: 'a refined backend architecture specification',
            jsonShape: RefinedSpecSchema,
            schema: ArchitectureSchema
        },
        {architecture: context.architecture, critique:context.critique},
        context
    );
}
