"use client";

import { useFormatter, useTranslations } from "next-intl";
import type { AppInfoProps } from "@/types";

const AppInfo = ({ version, releaseDate, className = "" }: AppInfoProps) => {
	const t = useTranslations("hero");
	const format = useFormatter();
	if (!version && !releaseDate) return null;
	return (
		<div className={`flex flex-wrap justify-center gap-2 ${className}`}>
			{version && (
				<span className="info-badge text-xs">
					<span className="font-medium text-gray-500 dark:text-white/40">
						{t("version")}
					</span>
					<span className="font-semibold text-heading">{version}</span>
				</span>
			)}
			{releaseDate && (
				<span className="info-badge text-xs">
					<span className="font-medium text-gray-500 dark:text-white/40">
						{t("updated")}
					</span>
					<time dateTime={releaseDate} className="font-semibold text-heading">
						{format.dateTime(new Date(releaseDate), { dateStyle: "long" })}
					</time>
				</span>
			)}
		</div>
	);
};

export default AppInfo;
