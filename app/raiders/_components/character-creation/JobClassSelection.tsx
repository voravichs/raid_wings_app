import Link from "next/link";
import { FiFeather } from "react-icons/fi";
import ChoiceCard from "./ChoiceCard";
import { JOB_CLASS_OPTIONS, type JobClass } from "@/util/characters";

type JobClassSelectionProps = {
    value: JobClass | "";
    onChange: (value: JobClass) => void;
};

export default function JobClassSelection({ value, onChange }: JobClassSelectionProps) {
    return (
        <fieldset>
            <legend className="font-serif text-2xl font-bold text-ink">4. Choose your Job Class</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {JOB_CLASS_OPTIONS.map((option) => (
                    <ChoiceCard
                        key={option.name}
                        name="jobClass"
                        value={option.name}
                        selected={value === option.name}
                        onChange={onChange}
                        title={option.name}
                        subtitle={option.subtitle}
                        description={option.description}
                    />
                ))}
            </div>
            <Link
                href="/rulebook/resources/job-classes"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-dark underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-dark"
            >
                <FiFeather aria-hidden="true" />
                Read about the Job Classes
            </Link>
        </fieldset>
    );
}
