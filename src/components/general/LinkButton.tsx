import Link from 'next/link'
import React from 'react'
import { IconType } from 'react-icons'

interface LinkButtonProps{
    href:string,
    text:string,
    icon:IconType,
    iconPosition?:"right"| "left",
    rounded?:boolean,
    download?:boolean
}

export default function LinkButton({href,text,icon:Icon,iconPosition="right",rounded,download=false}:LinkButtonProps) {
  return (
    <Link href={href} download={download} className={`flex items-center justify-center gap-2
                px-8 py-4
                rounded-xl
                border border-purple-500
                text-white
                font-semibold
                hover:bg-purple-500/10
                hover:border-purple-400
                transition-all
                duration-300 ${rounded?"rounded-2xl":"rounded-lg"}`}>
        {Icon && iconPosition === "left" && <Icon className='w-5 h-5'/>}
       {text}
        {Icon && iconPosition === "right" && <Icon className='w-5 h-5'/>}
    </Link>

//     <Link
//   href={href}
//   download={download}
//   className={`px-8 py-3 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-400 hover:to-amber-400 text-white font-medium duration-300 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 inline-flex items-center justify-center gap-2 ${
//     rounded ? "rounded-2xl" : "rounded-lg"
//   }`}
// >
//   {Icon && iconPosition === "left" && <Icon className="w-5 h-5" />}
//   {text}
//   {Icon && iconPosition === "right" && <Icon className="w-5 h-5" />}
//     </Link>
  
  )
}
