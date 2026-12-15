import type { IconType } from "react-icons";
import { FiCpu, FiImage, FiMessageSquare, FiSliders } from "react-icons/fi";
import { LuPlug } from "react-icons/lu";
import { MdTranslate } from "react-icons/md";
import { RiGithubFill, RiLinkedinFill } from "react-icons/ri";

const iconMap: Record<string, IconType> = {
	FiSliders,
	FiCpu,
	FiImage,
	FiMessageSquare,
	LuPlug,
	MdTranslate,
	RiLinkedinFill,
	RiGithubFill,
};

export const getIcon = (name: string): IconType | null => iconMap[name] ?? null;
