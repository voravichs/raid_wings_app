import { Dycen, MV, Star } from "@/mdx-components";

export default function RulebookTokenText({ text }: { text: string }) {
    return text.split(/(Dycen|MV|Star)/g).map((part, index) => {
        if (part === "Dycen") return <Dycen key={index} />;
        if (part === "MV") return <MV key={index} />;
        if (part === "Star") return <Star key={index} />;
        return part;
    });
}
