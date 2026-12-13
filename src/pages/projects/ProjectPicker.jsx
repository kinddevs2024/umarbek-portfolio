import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { FiCheck, FiChevronDown, FiGrid, FiSearch, FiX } from "react-icons/fi";
import projects from "./catalog.json";
import "./project-picker.css";

const labels = {
  ru: ["Выберите проект", "Поиск по названию или домену", "Закрыть", "Проектов не найдено"],
  en: ["Choose a project", "Search by name or domain", "Close", "No projects found"],
  uz: ["Loyihani tanlang", "Nom yoki domen bo‘yicha qidirish", "Yopish", "Loyiha topilmadi"],
};

export default function ProjectPicker({activeIndex, setActiveIndex}) {
  const {i18n} = useTranslation("global");
  const [title, placeholder, close, empty] = labels[i18n.language] || labels.en;
  const modal = useRef(null);
  const [query, setQuery] = useState("");
  const matches = projects.map((project,index) => ({...project,index}))
    .filter(({name,linksite}) => (name+" "+new URL(linksite).hostname).toLowerCase().includes(query.trim().toLowerCase()));

  function choose(index) {
    modal.current.close();
    setActiveIndex(index);
  }

  return (
    <div className="project-picker">
      <button type="button" className="picker-toggle" aria-haspopup="dialog" onClick={()=>{
        modal.current.showModal();
        modal.current.querySelector("input").focus();
        modal.current.querySelector("[aria-current=true]")?.scrollIntoView({block:"nearest"});
      }}>
        <FiGrid/><strong>{projects[activeIndex].name}</strong>
        <small>{activeIndex + 1} / {projects.length}</small><FiChevronDown/>
      </button>
      <dialog ref={modal} aria-label={title} onClose={()=>setQuery("")}
        onClick={e=>{if(e.target===modal.current) modal.current.close()}}>
        <div className="picker-body">
          <div className="picker-title"><strong>{title}</strong>
            <button type="button" aria-label={close} onClick={()=>modal.current.close()}><FiX/></button>
          </div>
          <label><FiSearch/><input type="search" placeholder={placeholder} aria-label={placeholder}
            value={query} onChange={e=>setQuery(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter" && matches.length) choose(matches[0].index)}} /></label>
          <div className="picker-list" key={query}>
            {matches.map(({index,imageLink,name,linksite})=>(
              <button type="button" key={name} aria-current={index===activeIndex} onClick={()=>choose(index)}>
                <img src={imageLink} alt="" loading="lazy"/>
                <span>{name}<small>{new URL(linksite).hostname}</small></span>
                {index===activeIndex && <FiCheck/>}
              </button>
            ))}
            {!matches.length && <p role="status">{empty}</p>}
          </div>
        </div>
      </dialog>
    </div>
  );
}
