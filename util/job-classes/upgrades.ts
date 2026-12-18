import type { ClassArtData, ClassUpgradeData } from "./types";

export function resolveClassUpgrade(
    arts: readonly ClassArtData[],
    upgrade: ClassUpgradeData,
): ClassArtData {
    if ("art" in upgrade) return upgrade.art;

    const matches = arts.filter((art) => art.artType === upgrade.baseArtType);
    if (matches.length !== 1) {
        throw new Error(`Expected one ${upgrade.baseArtType} for class upgrade ${upgrade.roll}.`);
    }
    return { ...matches[0], ...upgrade.changes };
}
