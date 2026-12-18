import DycenSandbox from "./_components/DycenSandbox";
import RulebookPageNavigation from "@/components/ui/RulebookPageNavigation";

export default function DycenRollerPage() {
    return (
        <>
            <h1>Dycen Roller</h1>
            <DycenSandbox />

            <RulebookPageNavigation
                nextLabel="Dice Calculator"
                nextHref="/rulebook/resources/dice-calc"
            />
        </>
    );
}
