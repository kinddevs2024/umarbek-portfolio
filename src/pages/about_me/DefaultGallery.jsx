import {SiReact,SiTypescript,SiNodedotjs,SiExpo,SiNextdotjs,SiJavascript,SiHtml5,SiCss3,SiExpress,SiMongodb,SiMongoose,SiJsonwebtokens,SiGit,SiGithub,SiLinux,SiDocker,SiNginx,SiVercel,SiVite,SiTailwindcss,SiMui,SiFigma,SiCanva,SiPython,SiFlutter,SiMysql,SiCplusplus,SiTelegram} from "react-icons/si";
import {FaCode,FaUserLock,FaBolt,FaDatabase} from "react-icons/fa";
import React from 'react'
import { useTranslation } from 'react-i18next';
import styled from "styled-components";


const DefaultGallery = () => {
    const { t } = useTranslation("global");

    React.useEffect(() => {
        if (window.location.hash === "#skills") {
            document.getElementById("skills")?.scrollIntoView();
        }
    }, []);

    const data = [
        ["React", SiReact, "#00a7d6"],
        ["TypeScript", SiTypescript, "#3178c6"],
        ["Node.js", SiNodedotjs, "#479a43"],
        ["React Native", SiReact, "#2196f3"],
        ["Expo", SiExpo, "#777dda"],
        ["Next.js", SiNextdotjs, "#708197"],
        ["JavaScript", SiJavascript, "#efc900"],
        ["HTML", SiHtml5, "#e34f26"],
        ["CSS", SiCss3, "#1572b6"],
        ["Express.js", SiExpress, "#8092aa"],
        ["MongoDB", SiMongodb, "#47a248"],
        ["Mongoose", SiMongoose, "#bb3030"],
        ["REST API", FaCode, "#169bc3"],
        ["JWT", SiJsonwebtokens, "#dd47b8"],
        ["RBAC", FaUserLock, "#448bdd"],
        ["Git", SiGit, "#f05032"],
        ["GitHub", SiGithub, "#788abb"],
        ["Linux", SiLinux, "#eba61b"],
        ["Docker Compose", SiDocker, "#2496ed"],
        ["Nginx", SiNginx, "#009639"],
        ["Vercel", SiVercel, "#8899b2"],
        ["Vite", SiVite, "#9175fd"],
        ["Tailwind CSS", SiTailwindcss, "#06b6d4"],
        ["Material UI", SiMui, "#007fff"],
        ["GSAP", FaBolt, "#63ad26"],
        ["Figma", SiFigma, "#fa6047"],
        ["Canva", SiCanva, "#00b8c4"],
        ["Python", SiPython, "#3776ab"],
        ["Flutter", SiFlutter, "#0f97e8"],
        ["MySQL", SiMysql, "#4877a1"],
        ["C++", SiCplusplus, "#3987bd"],
        ["Telegram Bot", SiTelegram, "#26a5e4"],
        ["CRUD", FaDatabase, "#a37edd"],
    ];

    return (
        <div className=' w-full h-full justify-center text-wrap text-center text-2xl  items-center'>
            <h1 data-enter="" id="skills" className="m-10 scroll-mt-28">
            {t("len")}
            </h1>
        <div className="grid grid-cols-1 container   mb-20 gap-4 sm:grid-cols-2 md:grid-cols-3">
            {data.map(([info, Icon, color], index) => (
                <div data-skill="" key={index}>
                    <StyledWrapper>
                        <div className="card  s mb-5 z-0">

                            <Icon className="h-40 w-full p-5" color={color} aria-label={info} />
                            <button className="card-button  hover:z-10 ">{info}</button>
                        </div>
                    </StyledWrapper>
                </div>
            ))}
        </div>
        </div>
    );
}

const StyledWrapper = styled.div`
  .card {

 border-radius: 20px;
 position: relative;
 padding: 1.8rem;
 transition: 0.5s ease-out;
 overflow: visible;
}

.card-details {
 color: black;
 height: 100%;
 gap: .5em;
 display: grid;
 place-content: center;
}

.card-button {
 transform: translate(-50%, 125%);
 width: 60%;
 border-radius: 1rem;
 border: none;
 background-color: #008bf8;
 color: #fff;
 font-size: 1rem;
 padding: .5rem 1rem;
 position: absolute;
 left: 50%;
 bottom: 0;
 opacity: 0;
 transition: 0.3s ease-out;
}

.text-body {
 color: rgb(134, 134, 134);
}

/*Text*/
.text-title {
 font-size: 1.5em;
 font-weight: bold;
}

/*Hover*/
.card:hover {
 border-color: #008bf8;
 box-shadow: 0 4px 18px 0 rgba(0, 0, 0, 0.25);
}

@media (hover:none){.card-button{opacity:1;transform:translate(-50%,50%)}}
.card:hover .card-button {
 transform: translate(-50%, 50%);
 opacity: 1;
}
`;

export default DefaultGallery;