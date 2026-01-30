# SpecSmith

SpecSmith is a small CLI that turns a high-level product idea into a structured backend design and API test plan using a staged AI-agent pipeline.

Instead of a single LLM call, SpecSmith runs focused AI "agents" in sequence: clarify requirements, design an architecture, critique it, refine the design, and generate a test plan. Each agent returns schema-validated JSON and the pipeline includes retries and cost/token tracking.

## Quick summary

- **Input:** a short product idea or prompt
- **Output:** JSON artifacts in the `output/` directory (clarified requirements, initial + final architecture, critique, and a test plan)
- **Purpose:** prototype a deterministic, auditable engineering workflow driven by AI agents

## Quick start

1. **Install**

    ```bash
    npm install
    ```

2. **Set your OpenAI API key (macOS Keychain example)**

    Store the key in Keychain:

    ```bash
    security add-generic-password -a "$USER" -s openai_api_key -w "sk-XXXX"
    ```

    Add to your shell config (example for `~/.zshrc`):

    ```bash
    export OPENAI_API_KEY=$(security find-generic-password -a "$USER" -s openai_api_key -w)
    ```

    Reload your shell:

    ```bash
    source ~/.zshrc
    ```

3. **Run**

    Provide a short idea on the command line:

    ```bash
    npm run dev -- "Build a backend service for managing medication reminders, including recurring schedules, missed doses, and notification delivery."
    ```

    Artifacts will be written to `output/`.

## Pipeline (high level)

    Idea → Clarifier → Architect → Critic → Refiner → TestPlanner

Each agent:

- has a single responsibility
- receives structured input and returns JSON with a strict schema
- output is validated (Zod) and retried if malformed
- logs token and cost usage

## Output artifacts

After a run, the `output/` folder contains:

- `clarified.json` — extracted/clarified requirements (core problem, users, features, constraints)
- `architecture.initial.json` — the first architecture draft (entities + endpoints)
- `critique.json` — reviewer feedback and risks
- `architecture.final.json` — refined architecture after applying critique
- `testplan.json` — structured API test cases (happy paths, edge cases, negative cases)

## Why this project

SpecSmith demonstrates how to orchestrate LLMs as part of a repeatable engineering workflow rather than a single, ad-hoc prompt. It emphasizes:

- modular agent roles
- explicit output schemas and validation
- review and refinement cycles
- cost and token awareness

## Project structure

Top-level files and key source files:

    src/
    ├─ agents/
    ├─ llm.ts
    ├─ orchestrator.ts
    ├─ schema.ts
    ├─ cli.ts
    └─ utils/

    output/  # generated artifacts

## Agent roles

- **Clarifier** — extract structured requirements from the idea
- **Architect** — propose entities and API endpoints
- **Critic** — find missing pieces and design risks
- **Refiner** — improve the architecture using critique
- **TestPlanner** — generate a structured API test plan

## Design principles

- Narrow, focused agent roles beat monolithic prompts
- Schemas define and enforce contracts
- Critics + refiners improve quality and prevent drift
- Preserve context and auditability
- Cap cost and tokens to avoid runaway usage

## Future work

- Generate executable tests from `testplan.json`
- Persist context across runs
- Add a web UI and RAG over project code
- Automate GitHub PR generation

## License / notes

This repository is a demonstration / prototype. See the source for implementation details and agent prompt contracts.
