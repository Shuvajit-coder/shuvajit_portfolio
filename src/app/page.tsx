import Nabvar from "@/components/general/navbar/Nabvar";

import Hero from "@/components/home/hero/Hero";
import ProjectSection from "@/components/projects/ProjectSection";
import TechStack from "@/components/techStacks/TechStack";
import Education from "@/components/education/Education";
import SocialContact from "@/components/contact/SocialContact";
import Contact from "@/components/contact/ContactSection";
import Footer from "@/components/Footer";
import React from 'react'

export default function page() {
  return (
    <div>
      <Nabvar/>
        <Hero/>
        <ProjectSection/>
        <TechStack/>
        <Education/>
        <SocialContact/>
        <Contact/>
        <Footer/>
    </div>
  )
}
