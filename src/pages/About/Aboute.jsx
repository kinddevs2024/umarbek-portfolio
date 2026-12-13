import React from 'react'
import { Analytics } from "@vercel/analytics/react"
import { Spinner } from "@material-tailwind/react";


const Aboute = () => {
  return (
    <div data-enter="" className='text-slate-950 w-full gap-7 h-full mt-8 mb-8 flex justify-center  flex-col items-center'>
      <Spinner className="h-16 w-16 dark:text-white text-gray-900/50" />
      <h1>we well retorn dis page</h1>
      <Analytics />
    </div>
  )
}

export default Aboute