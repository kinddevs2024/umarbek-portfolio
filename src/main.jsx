import {createRoot} from 'react-dom/client'
import {useState} from 'react'
import Knot from './Knot'
import './portfolio.css'

const projects=[
  ['Logic Coin','Android + Web','Навигация по чатам','React Native · TypeScript · Expo',
  'Когда вкладок больше, чем помещается на экране, поиск всё равно должен оставаться под рукой.',
  'Вынес поиск за пределы горизонтального списка. Затемнение по краям показывает, в какую сторону можно прокрутить вкладки. Для веба использовал CSS-маску, для Android — нативный эффект ScrollView. Опубликовал веб-версию и выпустил обновление через Expo.'],
  ['Edmission','EdTech','Заявки в университеты','React · Express · MongoDB',
  'Студенту важно видеть, что происходит с заявкой после отправки. Университету нужен свой интерфейс для обработки обращений.',
  'Спроектировал процесс подачи заявки и смены статуса. Создал кабинеты для студентов, университетов и администраторов. В REST API реализовал аутентификацию по JWT и доступ по ролям. Развернул сервис на Linux VPS с Nginx и PM2.'],
  ['Global Olimpiads','Web','Школьные олимпиады','React · Vite · Nginx',
  'Работал над переносом школьных олимпиад в онлайн. Отвечал за интерфейсы и их связь с сервером.',
  'Разрабатывал клиентскую часть на React и Vite. Разбирал ошибки обмена данными с REST API. На сервере настроил HTTPS и проксирование запросов через Nginx, работал с DNS и выпускал обновления платформы.']
]
const jobs=[
['07.2026 — сейчас','Logic Coin','Full-stack разработчик · проектная работа'],
['03.2026 — сейчас','Ozone school','Преподаватель веб-разработки и ИИ'],
['12.2025 — 07.2026','Edmission','Основатель и full-stack разработчик'],
['11.2025 — 01.2026','TENZOR SOFT','Full-stack разработчик'],
['08.2025 — 02.2026','Global Olimpiads','Full-stack разработчик'],
['10.2024 — 01.2025','ZAYRX','Full-stack разработчик']]
function Demo({index}){
 const [i,set]=useState(index===2?-1:0)
 const labels=[['Все','Личные','Группы'],['Отправлена','На проверке','Принята'],['12','16','20']][index]
 return <div className={'demo d'+index}><div className="panel">
 <small>{['Сообщения','Моя заявка','Математика  /  01'][index]}</small>
 <strong>{['Чаты','Computer Science','2³ + 2³ = ?'][index]}</strong>
 <div className="choices">{labels.map((l,n)=><button key={l} aria-pressed={i===n} onClick={()=>set(n)}>{l}</button>)}</div>
 <div className="result" aria-live="polite">{index===0?['Все сообщения','Личная переписка','Групповые обсуждения'][i]:index===1?['Заявка получена','Документы проверяются','Заявка одобрена'][i]:i===-1?'Выберите ответ':i===1?'Верно! 8 + 8 = 16':'Попробуй ещё раз'}</div>
 </div></div>
}
function App(){
 return <>
 <header id="top"><a className="logo" href="#top">umarbek<span>.</span></a><nav><a href="#projects">Проекты</a><a href="#experience">Опыт</a><a href="#about">Обо мне</a></nav><a className="contact" href="#contact">Связаться ↗</a></header>
 <main><section className="hero"><Knot/><div className="intro"><small><i/> Открыт к предложениям</small><h1>Umarbek<span>.</span></h1><h2>Full-stack developer</h2>
 <p>Создаю веб-сервисы и мобильные приложения. Преподаю веб-разработку и учу школьников работать с ИИ.</p><a className="primary" href="#projects">Мои проекты ↓</a><a className="github" href="https://github.com/kinddevs2024">GitHub ↗</a></div></section>
 <div className="stack">{['React','TypeScript','Node.js','React Native','MongoDB','Linux'].map(x=><b key={x}>{x}</b>)}</div>
 <section id="projects"><small>01 / Разработка</small><h2>Избранные проекты</h2>
 {projects.map(([title,type,task,stack,brief,solution],index)=><article key={title}><div><Demo index={index}/><figcaption>Интерактивный макет · пример интерфейса</figcaption></div><div><small>{type}</small><h3>{title}</h3><b>{task}</b><p>{brief}</p><div className="tech">{stack}</div><details><summary>Как я решил задачу</summary><p>{solution}</p></details></div></article>)}</section>
 <section id="experience"><small>02 / Карьера</small><h2>Опыт работы</h2>{jobs.map(([date,name,position])=><div className="job" key={name}><time>{date}</time><b>{name}</b><div>{position}</div></div>)}</section>
 <section id="about"><div><small>03 / Обо мне</small><h2>За пределами кода</h2></div><div><p>Мне нравится прослеживать весь путь действия пользователя. Что он видит, когда нажимает кнопку? Как сервер обрабатывает запрос? Что произойдёт, если связь прервётся?</p><p>На занятиях с девятиклассниками я часто прошу объяснить, почему работает их решение. Этот же вопрос задаю себе, когда проверяю собственный код или подсказки ИИ.</p></div></section>
 <footer id="contact"><small>04 / Контакты</small><h2>Обсудим проект?</h2><a className="primary" href="https://t.me/chertyhends">Telegram ↗</a><a className="github" href="https://github.com/kinddevs2024">GitHub ↗</a><a className="up" href="#top">↑ Наверх</a></footer>
 </main></>
}
createRoot(document.getElementById('root')).render(<App/>)

