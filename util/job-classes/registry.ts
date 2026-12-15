import type { JobClass } from "@/util/characters";
import { ASTRA_CLASS } from "./astra";
import { GAMBIT_CLASS } from "./gambit";
import { PHOENIX_CLASS } from "./phoenix";
import { QUILL_CLASS } from "./quill";
import type { JobClassData } from "./types";
import { WARDEN_CLASS } from "./warden";
import { ZEPHYR_CLASS } from "./zephyr";

export const JOB_CLASS_DATA: Record<JobClass, JobClassData> = {
    Astra: ASTRA_CLASS,
    Gambit: GAMBIT_CLASS,
    Phoenix: PHOENIX_CLASS,
    Quill: QUILL_CLASS,
    Warden: WARDEN_CLASS,
    Zephyr: ZEPHYR_CLASS,
};
