import LinkArrow from "../../Layout/LinkArrow";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { FiCode, FiSmartphone, FiBookOpen, FiMail } from "react-icons/fi";
import projects from "../projects/catalog.json";

export default function Highlights() {
  const { t } = useTranslation("global");
  const rows = [
    [FiCode, "webWork"],
    [FiSmartphone, "mobileWork"],
    [FiBookOpen, "teachingWork"],
  ];
  return (
    <section className="mt-10 mx-auto w-full max-w-4xl px-6 pb-16">
      <div data-enter-list="" className="flex flex-wrap items-center justify-between gap-3 border-b border-blue-gray-200 pb-4">
        <h2 className="text-2xl font-bold">{t("workTitle")}</h2>
        <Link className="underline underline-offset-4" to="/about_me#skills">{t("len")} <LinkArrow /></Link>
      </div>
      {rows.map(([Icon, key]) => (
        <div data-enter="" key={key} className="flex items-start gap-4 border-b border-blue-gray-100 py-5">
          <Icon size={24} className="mt-1 shrink-0 text-[#3d606e] dark:text-blue-gray-100" aria-hidden="true" />
          <div>
            <h3 className="font-bold text-lg">{t(key)}</h3>
            <p className="mt-1 text-base leading-relaxed">{t(key + "Detail")}</p>
          </div>
        </div>
      ))}
      <div data-enter-list="" className="mt-12 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">{t("featured")}</h2>
        <Link to="/projects" className="underline underline-offset-4">{t("allWorks")} ({projects.length}) <LinkArrow /></Link>
      </div>
      <div className="grid gap-6 sm:grid-cols-3 mt-6">
        {projects.slice(0, 3).map(({name, imageLink, linksite}) => (
          <a data-enter="" key={name} href={linksite} target="_blank" rel="noreferrer" className="group">
            <img className="aspect-[8/5] w-full object-contain rounded-xl shadow-md transition-transform group-hover:-translate-y-1" src={imageLink} alt="" loading="lazy" />
            <h3 className="mt-3 font-semibold">{name} <LinkArrow /></h3>
          </a>
        ))}
      </div>
    </section>
  );
}

export function EmailLink() {
  return <a className="inline-flex items-center gap-2 underline underline-offset-4" href="mailto:engumarbek@gmail.com"><FiMail aria-hidden="true"/>engumarbek@gmail.com</a>;
}
