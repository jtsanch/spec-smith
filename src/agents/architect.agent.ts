import { runAgent } from '../llm.js';
import {ArchitectureSchema, RunContext} from '../schema';

const ArchitectSpecShape = `{
    "entities": [
        {
            "name": string,
            "fields": string[],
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

export function runArchitect(context: RunContext) {
    return runAgent(
        {
            name: 'architect',
            role: 'a senior backend architect',
            task: 'Design backend entities and REST endpoints based on the clarified spec',
            responseType: 'a backend architecture specification',
            jsonShape: ArchitectSpecShape,
            schema: ArchitectureSchema
        },
        context.clarified,
        context
    );
}
