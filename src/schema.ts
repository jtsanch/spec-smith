import {z, ZodSchema} from "zod";

export const ClarifiedSpecSchema = z.object({
    problem: z.string(),
    users: z.array(z.string()),
    coreFeatures: z.array(z.string()),
    constraints: z.array(z.string())
});

export const ArchitectureSchema = z.object({
    entities: z.array(z.object({
        name: z.string(),
        fields: z.array(z.string())
    })),
    endpoints: z.array(z.object({
        method: z.string(),
        path: z.string(),
        description: z.string()
    }))
});

export const ValidationSchema = z.object({
    issues: z.array(z.string()),
    approved: z.boolean()
});

export const CritiqueSchema = z.object({
    issues: z.array(z.string()),
    severity: z.enum(["low", "medium", "high"])
});

export type AgentConfig<T> = {
    name: string;
    role: string;        // X
    task: string;        // Y
    responseType: string; // Z
    jsonShape: string;
    schema: ZodSchema<T>; // S
};
export const TestPlanSchema = z.object({
    apiTests: z.array(z.object({
        name: z.string(),
        endpoint: z.string(),
        method: z.string(),
        expectedStatus: z.number(),
        description: z.string()
    })),
    edgeCases: z.array(z.string()),
    negativeCases: z.array(z.string())
});

export type RunContext = {
    idea: string;
    clarified?: ClarifiedSpec;
    architecture?: ArchitectureSpec;
    critique?: Critique;
    refinedArchitecture?: ArchitectureSpec;
    testPlan?: TestPlan;
};


export type TestPlan = z.infer<typeof TestPlanSchema>;
export type ClarifiedSpec = z.infer<typeof ClarifiedSpecSchema>;
export type ArchitectureSpec = z.infer<typeof ArchitectureSchema>;
export type ValidationResult = z.infer<typeof ValidationSchema>;

export const RefinedArchitectureSchema = ArchitectureSchema;
export type Critique = z.infer<typeof CritiqueSchema>;
export type RefinedArchitecture = ArchitectureSpec;

