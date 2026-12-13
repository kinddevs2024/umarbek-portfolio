import { Carousel } from "@material-tailwind/react";
import styled from "styled-components";
import React, {  } from 'react'
import ProjectPicker from "./ProjectPicker";
import { Link } from "react-router-dom";
import data from "./catalog.json";
import Buttono from "./Buttono";


export function CarouselCustomNavigation() {

    return (
        <Carousel
            className="rounded-xl   max-w-[1200px] [&>button]:bg-black/30 [&>button]:rounded-full"
            navigation={props => <ProjectPicker {...props} />}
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

                                <div className="project-info">
                                    <div>
                                        <h2>{name}</h2>
                                        <p>{new URL(linksite).hostname}</p>
                                    </div>
                                    <Buttono linksite={linksite} />
                                </div>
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

.project-info {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  padding: 1.25rem 1rem 1rem;
  text-align: left;
  overflow-wrap: anywhere;
}

.project-info h2 {
  font-size: 1.25rem;
  font-weight: 700;
  line-height: 1.3;
}

.project-info p {
  margin-top: 0.35rem;
  font-size: 0.9rem;
  color: #e1edf1;
}

.project-info > a {
  justify-self: end;
  padding: 0.625rem 1rem;
}

@media (max-width: 699px) {
  .project-info {
    grid-template-columns: minmax(0, 1fr);
    padding: 1rem 0.5rem 0.625rem;
  }
}


`;