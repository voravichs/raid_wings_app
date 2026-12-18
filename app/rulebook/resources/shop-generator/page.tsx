import ShopGenerator from "./_components/ShopGenerator";
import RulebookPageNavigation from "@/components/ui/RulebookPageNavigation";

export default function ShopGeneratorPage() {
    return (
        <>
            <p className="mb-8">
                Resources &gt; <strong>Shop Generator</strong>
            </p>

            <h1>Shop Generator</h1>

            <ShopGenerator />

            <RulebookPageNavigation
                nextLabel="Dycen Roller"
                nextHref="/rulebook/resources/dycen-roller"
            />
        </>
    );
}
