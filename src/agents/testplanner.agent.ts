import { runAgent } from "../llm.js";
import {RunContext, TestPlanSchema} from '../schema';

const TestPlanSchemaString = `{
    "apiTests": [
        {
            "name": "string",
            "endpoint": "string",
            "method": "string",
            "expectedStatus": number,
            "description": "string"
        }
    ],
    "edgeCases": "string"[],
    "negativeCases": "string"[]
}`;

export function runTestPlanner(context: RunContext) {
    return runAgent(
        {
            name: "testplanner",
            role: "a senior QA engineer",
            task: "Design a comprehensive API test plan for the given architecture",
            responseType: "a structured test plan including API tests, edge cases, and negative cases",
            jsonShape: TestPlanSchemaString,
            schema: TestPlanSchema
        },
        context.architecture,
        context
    );
}
