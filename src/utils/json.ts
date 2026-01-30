export function extractJSON(raw: string): string {
    const cleaned = raw
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

    const first = cleaned.indexOf("{");
    const last = cleaned.lastIndexOf("}");

    if (first === -1 || last === -1) {
        throw new Error("No JSON object found in output");
    }

    return cleaned.slice(first, last + 1);
}
