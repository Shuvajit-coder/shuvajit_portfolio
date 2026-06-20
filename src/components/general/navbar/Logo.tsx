import Link from 'next/link'
import React from 'react'
 import { LuCodeXml } from "react-icons/lu";

export default function Logo() {
  return (
    <div>
      <Link href={'/'} className=' flex items-center space-x-2'>
        <div className='w-10 h-10 bg-white rounded-full grid place-items-center'>
           <LuCodeXml/> 
        </div>
        <p className='text-white font-bold md:text-2xl hidden sm:block'>Shuvajit</p>
      </Link>
    </div>
  )
}
