import { Command } from 'commander';
import {runPipeline} from './orchestrator';

const program = new Command();

program
    .argument('<idea>', 'Product idea to spec')
    .action(async (idea) => {
        if (!idea || idea.trim().length === 0) {
            console.error("Error: idea is required");
            process.exit(1);
        }
        console.log('Running SpecSmith...\n');
        const result = await runPipeline(idea);
        console.log('Done. Files written to /output');
        console.log(result);
    });

program.parse();
