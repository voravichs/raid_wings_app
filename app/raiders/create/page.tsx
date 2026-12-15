import type { Metadata } from "next";
import CharacterCreator from "../_components/CharacterCreator";

export const metadata: Metadata = {
    title: "Create a Raider | Raid Wings",
    description: "Create a Raid Wings character.",
};

export default function CreateRaiderPage() {
    return <CharacterCreator />;
}
