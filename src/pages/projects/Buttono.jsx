import LinkArrow from "../../Layout/LinkArrow";
import React from "react";
import { useTranslation } from "react-i18next";

export default function Buttono({linksite}) {
  const {t} = useTranslation("global");
  return (
    <a href={linksite} target="_blank" rel="noreferrer"
       className="inline-flex items-center gap-2 rounded-xl bg-white p-2 font-semibold text-[#0e418f] hover:bg-blue-50">
      <LinkArrow /> {linksite.startsWith("https://github.com/") ? "GitHub" : t("open")}
    </a>
  );
}
