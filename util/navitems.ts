import type { IconType } from "react-icons";
import { FiBookOpen, FiDownload, FiFeather, FiMonitor, FiUsers } from "react-icons/fi";

export type NavItem = {
    label: string;
    href: string;
    icon: IconType;
};

export const navItems: NavItem[] = [
    { label: 'Lore', href: '/lore', icon: FiFeather },
    { label: 'Rulebook', href: '/rulebook/introduction/overview', icon: FiBookOpen },
    { label: 'Raiders', href: '/raiders', icon: FiUsers },
    { label: 'VTT', href: '/vtt', icon: FiMonitor },
    { label: 'Downloads', href: '/download', icon: FiDownload },
];
