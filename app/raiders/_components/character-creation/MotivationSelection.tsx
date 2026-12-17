import ChoiceCard from "./ChoiceCard";
import SuggestionRoller from "./SuggestionRoller";
import { MOTIVATION_OPTIONS, type Motivation } from "@/util/characters";

const motivationSuggestions = ["Leader", "Battle-Hungry", "Looter", "Newbie", "Veteran", "Roleplayer"] as const satisfies readonly Motivation[];

type MotivationSelectionProps = {
    value: Motivation | "";
    onChange: (value: Motivation) => void;
};

export default function MotivationSelection({ value, onChange }: MotivationSelectionProps) {
    return (
        <fieldset className="relative">
            <legend className="font-serif text-2xl font-bold text-ink lg:pr-56">2. Choose your Motivation</legend>
            <div className="mt-1 flex flex-wrap items-center justify-between gap-3 lg:block lg:pr-56">
                <p className="text-ink/70">Your Motivation gives you a special mechanical bonus.</p>
                <div className="ml-auto lg:absolute lg:-top-8 lg:right-0">
                    <SuggestionRoller choice="Motivation" outcomes={motivationSuggestions} />
                </div>
            </div>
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
