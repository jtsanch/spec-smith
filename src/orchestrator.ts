import { runClarifier } from './agents/clarifier.agent.js';
import { runArchitect } from './agents/architect.agent.js';
import { runCritic } from './agents/critic.agent.js';
import { runRefiner } from './agents/refiner.agent.js';
import fs from 'fs/promises';
import {runTestPlanner} from './agents/testplanner.agent';
import {RunContext} from './schema';

export async function runPipeline(idea: string) {

    const context: RunContext = {
        idea
    };
    await fs.mkdir('output', { recursive: true });

    context.clarified = await runClarifier(context);
    context.architecture = await runArchitect(context);

    context.critique = await runCritic(context);

    context.refinedArchitecture = context.architecture;
    if (context.critique.issues.length > 0) {
        context.refinedArchitecture = await runRefiner(context);
    }

    context.testPlan = await runTestPlanner(context);

    await fs.writeFile("output/context.json", JSON.stringify(context, null, 2));

    await fs.writeFile('output/testplan.json', JSON.stringify(context.testPlan, null, 2));
    await fs.writeFile('output/clarified.json', JSON.stringify(context.clarified, null, 2));
    await fs.writeFile('output/architecture.initial.json', JSON.stringify(context.architecture, null, 2));
    await fs.writeFile('output/critique.json', JSON.stringify(context.critique, null, 2));
    await fs.writeFile('output/architecture.final.json', JSON.stringify(context.refinedArchitecture, null, 2));

    return context;
}
