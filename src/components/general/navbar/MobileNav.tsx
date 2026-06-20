// import React from 'react'
// import { navLinks } from './Nabvar'
// import Link from 'next/link'

// interface MobileNavProps{
//     navOpen:boolean
// }

// export default function MobileNav({navOpen}:MobileNavProps) {
//     const showMobileNav = navOpen?"translate-x-0":"translate-x-[100%]"
//   return (
//     <>
//       {/* insetbg */}
//       <div className={`fixed inset-0 z-50 bg-black/30 opacity-30 w-full h-screen transition-all duration-500 ${showMobileNav}`}>
//       </div>

//       {/* navLink */}
//       <ul className={`fixed flex items-center justify-center text-white flex-col h-full transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] z-80 bg-slate-800 space-y-1 right-0 top-0 ${showMobileNav}`}>
//            {navLinks.map((link)=>{
//             return <li key={link.url} >
//                 <Link href={link.url} className='flex justify-center  text-xl items-center font-medium text-white py-4 px-6 rounded-lg hover:bg-slate-700/50 hover:text-blue-400 transition-all duration-300 border-b  border-slate-700/30 w-full text-center'>{link.label}</Link>
//             </li>
//            })}
//       </ul>
//     </>
//   )
// }
import React from "react";
import Link from "next/link";
import { navLinks } from "./Nabvar";

interface MobileNavProps {
  navOpen: boolean;
  setNavOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function MobileNav({
  navOpen,
  setNavOpen,
}: MobileNavProps) {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setNavOpen(false)}
        className={`fixed inset-0 bg-black/60 z-[997] transition-all duration-300 ${
          navOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
        }`}
      />

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-screen w-[80%] sm:w-[60%] bg-slate-900 z-[998]
        transform transition-transform duration-500 ease-in-out
        ${navOpen ? "translate-x-0" : "translate-x-full"}`}
      >
        <ul className="flex flex-col justify-center items-center h-full space-y-6">
          {navLinks.map((link) => (
            <li key={link.url}>
              <Link
                href={link.url}
                onClick={() => setNavOpen(false)}
                className="text-white text-xl font-medium hover:text-blue-400 transition-colors duration-300"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}