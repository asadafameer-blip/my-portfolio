"use client"

import { useState } from "react"
import HomeSection from "@/components/HomeSection"
import Navbar from "@/components/Navbar"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"
import Footer from "@/components/footer"  // 👈 Footer import karein

export default function Home() {
  const [lang, setLang] = useState("en")

  return (
    <main>
      <Navbar lang={lang} setLang={setLang} />

      <section id="home">
        <HomeSection lang={lang} />
      </section>

      <section id="about">
        <About lang={lang} />
      </section>

      <section id="skills">
        <Skills lang={lang} />
      </section>

      <section id="projects">
        <Projects lang={lang} />
      </section>

      <section id="contact">
        <Contact lang={lang} />
      </section>

      {/* 👇 Footer yahan add karein */}
      <Footer lang={lang} />
    </main>
  )
}