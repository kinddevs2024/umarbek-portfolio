import React, { useLayoutEffect, useState } from 'react'
import {useContact} from '../../useContact';
import {
  Button,
  Dialog,
  DialogHeader,
  DialogBody,
  DialogFooter,
  Input,
  Textarea,
  Typography,
} from "@material-tailwind/react";
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Rule from './Rule';
import gsap from 'gsap';

const MessageDialog = () => {



  useLayoutEffect(() =>{
    gsap.to("Button",{rotation:0,  delay:2});
    gsap.to(".mess",{ scale:1,  delay:1.4},);
    gsap.to(".mess",{ scale:0 , delay:0},);

});

  const { t } = useTranslation("global");


  const [open, setOpen] = React.useState(false);

  const handleOpen = () => setOpen(!open);

  const {name,setName,tel,setTel,status,sent_mesj} = useContact()

  return (
    <div className=' '>
      <Button  className='dark:bg-gray-100 mess cursor-none dark:text-black' onClick={handleOpen}>{t("mess")}</Button>
      <Dialog className='   ' open={open} size="xs" handler={handleOpen}>
        <div className="flex   items-center justify-between">
          <DialogHeader className="flex flex-col items-start ">
            <Typography className="mb-1 max-w-64 text-wrap " variant="h4">
              {t("message")}<Link to={"https://t.me/UUmarbek_work"}>{"UUmarbek_work"}</Link>
            </Typography>
          </DialogHeader>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="mr-3 h-5 w-5"
            onClick={handleOpen}
          >
            <path
              fillRule="evenodd"
              d="M5.47 5.47a.75.75 0 011.06 0L12 10.94l5.47-5.47a.75.75 0 111.06 1.06L13.06 12l5.47 5.47a.75.75 0 11-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 01-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 010-1.06z"
              clipRule="evenodd"
            />
          </svg>
        </div>
        <DialogBody>
          <Typography className="mb-10 text-md -mt-7  " variant="lead">
              <Rule/>
          </Typography>
          <div className="grid gap-6">
            <Input

              label={t("tel")}
              className=' '
              maxLength={150} value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <Textarea
              maxLength={2000} value={tel}
              className=''
              onChange={(e) => setTel(e.target.value)}
              label={t("mes")} />
          </div>
        </DialogBody>
        <DialogFooter className="space-x-2 ">
          <Button variant="text" className='text-red-700' onClick={handleOpen}>
            cancel
          </Button>
          {status && <div role="status" className="text-sm p-2">{t(status)} {status==="fallback" && <a className="underline" href="https://t.me/UUmarbek_work" target="_blank" rel="noreferrer">Telegram ↗</a>}</div>}
<Button type="button" variant="gradient" className='text-white bg-gradient-to-tr from-green-400 to-green-700' disabled={status==="sending"} onClick={sent_mesj}>{t("mess")}
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  )
}

export default MessageDialog;