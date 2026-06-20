// "use client"
// import React, { useEffect, useState } from 'react'
// import Logo from './Logo'
// import Link from 'next/link'
// import LinkButton from '../LinkButton'
// import { LuDownload, LuMenu, LuX } from 'react-icons/lu'
// import MobileNav from './MobileNav'


// export const navLinks = [
//     {url:"#home",label:"Home"},
//     {url:"#projects",label:"Projects"},
//     {url:"#tech-stack",label:"Tech Stack"},
//     {url:"#education",label:"Education"},
//     {url:"#contact",label:"Contact"},

// ]

// export default function Nabvar() {
//     const [navOpen,setNavOpen] = useState(false)
//     const [navBg,setNavBg]=useState(false)

//     useEffect(()=>{
//         const navHandler = ()=>{
//             if(window.scrollY >= 90) setNavBg(true);
//             if(window.scrollY < 90) setNavBg(false)
//         }

//         window.addEventListener("scroll",navHandler)

//         return ()=> {
//         return window.removeEventListener("scroll",navHandler)
//     }
//     },[])
//   return (
//    <nav className={`h-[72px] fixed z-50 w-full transition-all duration-300 ${navBg? "bg-slate-900 shadow-md": ""}`}>
//        <div className=' flex items-center h-full justify-between w-[90%] mx-auto'>
//           {/*logo*/}
//           <Logo/>

//           {/**nav link */}
//           <ul className='hidden lg:flex space-x-10'>
//             {navLinks.map((link)=>{
//                 return (
//                     <li key={link.url}>
//                         <Link href={link.url} className='text-white hover:text-blue-400 font-medium transition-colors duration-300'>{link.label}</Link>
//                     </li>
//                 )
//             })}
//           </ul>


//           {/*button*/}
//           <div className='hidden lg:block'>
//              <LinkButton href='/documents/cv.pdf' text='Download CV' download icon={LuDownload} iconPosition='left'/>
//           </div>
//           <button className='w-8 h-8 cursor-pointer text-white z-100 lg:hidden' onClick={()=>setNavOpen(!navOpen)}>
//             {navOpen ? <LuX size={30}/> : <LuMenu size={30}/>}
//           </button>

//           <MobileNav navOpen={navOpen}/>
//     </div>
//    </nav>
//   )
// }

"use client";

import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import Link from "next/link";
import LinkButton from "../LinkButton";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import MobileNav from "./MobileNav";

export const navLinks = [
  { url: "#home", label: "Home" },
  { url: "#projects", label: "Projects" },
  { url: "#tech-stack", label: "Tech Stack" },
  { url: "#education", label: "Education" },
  { url: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [navOpen, setNavOpen] = useState(false);
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const navHandler = () => {
      setNavBg(window.scrollY >= 90);
    };

    window.addEventListener("scroll", navHandler);

    return () => {
      window.removeEventListener("scroll", navHandler);
    };
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full h-[72px] z-[999] transition-all duration-300 ${
          navBg
            ? "bg-slate-900/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="flex items-center justify-between h-full w-[90%] mx-auto">
          <Logo />

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center space-x-10">
            {navLinks.map((link) => (
              <li key={link.url}>
                <Link
                  href={link.url}
                  className="text-white font-medium hover:text-blue-400 transition-colors duration-300"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Desktop Button */}
          <div className="hidden lg:block">
            <LinkButton
              href="/documents/cv.pdf"
              text="Download CV"
              download
              icon={LuDownload}
              iconPosition="left"
            />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="lg:hidden text-white z-[1000]"
          >
            {navOpen ? <LuX size={30} /> : <LuMenu size={30} />}
          </button>
        </div>
      </nav>

      <MobileNav navOpen={navOpen} setNavOpen={setNavOpen} />
    </>
  );
}