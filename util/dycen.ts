export const CANONICAL_DYCEN_SHAPES = [3, 4, 6, 8, 10, 12, 20] as const;
export type DycenShape = (typeof CANONICAL_DYCEN_SHAPES)[number];

export type Dycen = {
    numberOfFaces: DycenShape;
    faces: number[];
};

export const NORMAL_D6: Dycen = {
    numberOfFaces: 6,
    faces: [1, 2, 3, 4, 5, 6],
};

export function createNormalD6(): Dycen {
    return { ...NORMAL_D6, faces: [...NORMAL_D6.faces] };
}

function isDycen(value: unknown): value is Dycen {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const dycen = value as Record<string, unknown>;
    return (
        typeof dycen.numberOfFaces === "number" &&
        CANONICAL_DYCEN_SHAPES.some((shape) => shape === dycen.numberOfFaces) &&
        Array.isArray(dycen.faces) &&
        dycen.faces.length === dycen.numberOfFaces &&
        dycen.faces.every((face) => typeof face === "number" && Number.isFinite(face))
    );
}

export function isDycenCollection(value: unknown): value is Dycen[] {
    return Array.isArray(value) && value.every(isDycen);
}
