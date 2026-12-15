import ChoiceCard from "./ChoiceCard";
import { MOTIVATION_OPTIONS, type Motivation } from "@/util/characters";

type MotivationSelectionProps = {
    value: Motivation | "";
    onChange: (value: Motivation) => void;
};

export default function MotivationSelection({ value, onChange }: MotivationSelectionProps) {
    return (
        <fieldset>
            <legend className="font-serif text-2xl font-bold text-ink">2. Choose your Motivation</legend>
            <p className="mt-1 text-ink/70">Your Motivation gives you a special mechanical bonus.</p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {MOTIVATION_OPTIONS.map((option) => (
                    <ChoiceCard
                        key={option.name}
                        name="motivation"
                        value={option.name}
                        selected={value === option.name}
                        onChange={onChange}
                        title={option.name}
                        flavorText={option.flavorText}
                        description={option.effect}
                    />
                ))}
            </div>
        </fieldset>
    );
}
