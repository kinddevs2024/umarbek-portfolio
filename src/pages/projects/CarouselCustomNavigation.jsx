import { Carousel } from "@material-tailwind/react";
import styled from "styled-components";
import React, {  } from 'react'
import { useTranslation } from 'react-i18next';
import { Link } from "react-router-dom";
import data from "./catalog.json";
import Buttono from "./Buttono";


export function CarouselCustomNavigation() {




    const { t } = useTranslation("global");

    return (
        <Carousel
            className="rounded-xl   max-w-[1200px] [&>button]:bg-black/30 [&>button]:rounded-full"
            navigation={({ setActiveIndex, activeIndex, length }) => (
                <div className="absolute bottom-3 z-10 left-1/2 flex items-center gap-3 -translate-x-1/2">
                    <select aria-label={t("projects")} className="rounded-lg border border-gray-400 bg-white text-gray-900 text-sm p-2 max-w-[60vw]" value={activeIndex} onChange={event=>setActiveIndex(Number(event.target.value))}>
                        {data.map(({name},i)=><option key={name} value={i}>{name}</option>)}
                    </select>
                    <span className="whitespace-nowrap">{activeIndex+1} / {length}</span>
                </div>
            )}
        >





            {data.map(({ imageLink, name, linksite }, index) => (
                <div key={index} >

                    <div>
                        <StyledWrapper className="StyledWrapper " >
                            <div className="card dark:bg-[#3d606eb4] mx-9 my-20 md:mx-20">
                                <div className="align">
                                    <span className="red" />
                                    <span className="yellow" />
                                    <span className="green" />
                                </div>

                                <Link to={linksite} target="_blank" rel="noreferrer">
                                
                                <img src={imageLink} loading={index===0?"eager":"lazy"} className="rounded-xl w-full aspect-[8/5] object-contain" alt={name} />
                                </Link>

                                <h1 className=" text-center "> {name}</h1>
                                <h1 className=" flex flex-col  items-center gap-2" >
                                    <span className="break-all text-sm">{new URL(linksite).hostname}</span>
                                    {/* <Button/> */}
                                    <Buttono linksite={linksite}/>
                                </h1>
                            </div>
                        </StyledWrapper>
                    </div>
                </div>
            ))}
        </Carousel>
    );
}

const StyledWrapper = styled.div`
  .card {
  height: 100%;
  padding: 0.5rem;
  background: #3D606E;
  border-radius: 8px;
  backdrop-filter: blur(5px);
  border-bottom: 3px solid rgba(255, 255, 255, 0.623);
  border-left: 2px  rgba(255, 255, 255, 0.545) outset;
  box-shadow: -40px 50px 30px rgba(0, 0, 0, 0.280);
  transition: .4s;
  overflow: hidden;
  color: white;
}



.align {
  padding: 1rem;
  display: flex;
  flex-direction: row;
  gap: 5px;
  align-self: flex-start;
}

.red {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ff605c;
  box-shadow: -5px 5px 5px rgba(0, 0, 0, 0.280);
}

.yellow {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #ffbd44;
  box-shadow: -5px 5px 5px rgba(0, 0, 0, 0.280);
}

.green {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: #00ca4e;
  box-shadow: -5px 5px 5px rgba(0, 0, 0, 0.280);
}

.card h1 {
  margin: 1.3rem;
  text-shadow: -10px 5px 10px rgba(0, 0, 0, 0.573);
}


`;