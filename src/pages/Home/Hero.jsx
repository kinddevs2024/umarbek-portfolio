import Highlights, { EmailLink } from './Highlights';
import React, { useEffect, useLayoutEffect } from 'react'
import { } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from "@material-tailwind/react";
import MessageDialog from '../about_me/MessageDialog';

const Hero = () => {
    const { t } = useTranslation("global");

    return (
        <div>
            <section className='container home-intro'>
                <div className='flex justify-center flex-col gap-5 items-center w-full'>
                    <h1 data-enter="" className='text-4xl .box w-80 -mb-[30px]'><img src="/me.png" alt="smile" /></h1>
                    <h1 data-enter="" className='text-2xl sm:text-4xl text-center'>{t("I")}</h1>
                    <h1 data-enter="" className="sm:text-5xl font-extrabold text-xl md:max-w-[60%]  w-full text-center object-cover  - bg-no-repeat ">{t("gtext")}</h1>
                    <h1 data-enter="" className='sm:text-2xl text-md font-extralight md:w-full  sm:max-w-[60%] w-full px-4 text-center'>{t("vtext")}</h1>
                    <div data-enter-list="" className="flex gap-5 xl:hidden"><a href="https://t.me/UUmarbek_work">Telegram</a><a href="https://www.instagram.com/uumarbek_kd/">Instagram</a></div>
                    <div data-enter-list="" className="flex flex-wrap gap-5 justify-center items-center"><MessageDialog /><EmailLink /></div>
                </div>
            </section>
            <Highlights />
        </div>
    )
}

export default Hero;
