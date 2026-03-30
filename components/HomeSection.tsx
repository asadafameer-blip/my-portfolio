"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef, useEffect, useState } from "react"
import Image from "next/image"

export default function Homesection({ lang = "en" }) {

  const containerRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 150])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9])

  const [particles, setParticles] = useState([])

  // Translations
  const translations = {
    en: {
      greeting: "Hi I'm",
      name: "Sadaf Ameer",
      viewWork: "View Work",
      downloadCV: "Download CV"
    },
    ur: {
      greeting: "ہیلو میں ہوں",
      name: "سعدف امیر",
      viewWork: "کام دیکھیں",
      downloadCV: "CV ڈاؤن لوڈ کریں"
    },
    fr: {
      greeting: "Bonjour je suis",
      name: "Sadaf Ameer",
      viewWork: "Voir le travail",
      downloadCV: "Télécharger CV"
    },
    zh: {
      greeting: "你好，我是",
      name: "Sadaf Ameer",
      viewWork: "查看作品",
      downloadCV: "下载简历"
    },
    ar: {
      greeting: "مرحباً أنا",
      name: "سدف أمير",
      viewWork: "عرض العمل",
      downloadCV: "تحميل السيرة الذاتية"
    }
  }

  const t = translations[lang] || translations.en

  useEffect(() => {
    const generatedParticles = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 10 + 5
    }))
    setParticles(generatedParticles)
  }, [])

  // TYPEWRITER
  const [displayText, setDisplayText] = useState("")
  const [index, setIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [textIndex, setTextIndex] = useState(0)

  const texts = [
    "Full Stack Developer",
    "UI/UX Designer",
    "Problem Solver"
  ]

  useEffect(() => {
    const current = texts[textIndex]

    if (!isDeleting && index < current.length) {
      const t = setTimeout(() => {
        setDisplayText(prev => prev + current[index])
        setIndex(prev => prev + 1)
      }, 100)
      return () => clearTimeout(t)
    }

    if (isDeleting && index > 0) {
      const t = setTimeout(() => {
        setDisplayText(prev => prev.slice(0, -1))
        setIndex(prev => prev - 1)
      }, 50)
      return () => clearTimeout(t)
    }

    if (!isDeleting && index === current.length) {
      setTimeout(() => setIsDeleting(true), 1500)
    }

    if (isDeleting && index === 0) {
      setIsDeleting(false)
      setTextIndex((prev) => (prev + 1) % texts.length)
    }

  }, [index, isDeleting, textIndex])

  const projects = [
    'https://markazzshop.com',
    'https://lazak.vercel.app/',
    'https://hamme.com.pk'
  ]

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center pt-20 pb-10 px-4 bg-[#030014]"
    >

      {/* PARTICLES */}
      {particles.length > 0 && (
        <div className="absolute inset-0">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute bg-blue-400/20 rounded-full"
              style={{
                left: `${p.x}%`,
                top: `${p.y}%`,
                width: p.size,
                height: p.size,
              }}
              animate={{ y: [0, -20, 0] }}
              transition={{
                duration: p.duration,
                repeat: Infinity
              }}
            />
          ))}
        </div>
      )}

      {/* MAIN BOX */}
      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-50 p-8 md:p-16 rounded-3xl bg-black/40 border border-blue-500 max-w-3xl w-full shadow-2xl text-center"
      >
        
        {/* TRAIN EDGE ANIMATION - Only on border */}
        <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
          {/* Moving light on top border */}
          <motion.div
            className="absolute h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"
            style={{ top: 0, left: 0, right: 0 }}
            animate={{
              x: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
            }}
          />
          
          {/* Moving light on right border */}
          <motion.div
            className="absolute w-[2px] bg-gradient-to-b from-transparent via-purple-500 to-transparent"
            style={{ right: 0, top: 0, bottom: 0 }}
            animate={{
              y: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
              delay: 0.5,
            }}
          />
          
          {/* Moving light on bottom border */}
          <motion.div
            className="absolute h-[2px] bg-gradient-to-r from-transparent via-pink-500 to-transparent"
            style={{ bottom: 0, left: 0, right: 0 }}
            animate={{
              x: ["100%", "-100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
              delay: 1,
            }}
          />
          
          {/* Moving light on left border */}
          <motion.div
            className="absolute w-[2px] bg-gradient-to-b from-transparent via-cyan-500 to-transparent"
            style={{ left: 0, top: 0, bottom: 0 }}
            animate={{
              y: ["100%", "-100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              repeatType: "loop",
              delay: 1.5,
            }}
          />
        </div>

        {/* IMAGE */}
        <div className="relative w-28 h-28 md:w-36 md:h-36 mx-auto mb-6">
          <Image
            src="/hero-image.jpg"
            alt="profile"
            fill
            className="rounded-full object-cover border-2 border-blue-500"
          />
        </div>

        {/* NAME */}
        <h1 className="text-3xl md:text-5xl font-bold text-white">
          {t.greeting} <span className="text-blue-400">{t.name}</span>
        </h1>

        {/* TYPEWRITER */}
        <p className="text-white mt-3 text-base md:text-lg">
          &lt;{displayText}/&gt;
        </p>

        {/* BUTTONS */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

          {/* VIEW WORK */}
          <button
            onClick={() => {
              projects.forEach(link => window.open(link, "_blank"))
            }}
            className="px-6 py-3 bg-blue-600 rounded-full text-white font-semibold hover:scale-110 hover:bg-blue-700 transition-all duration-300 shadow-lg"
          >
            {t.viewWork}
          </button>

          {/* DOWNLOAD CV */}
          <a 
            href="/Sadaf_Ameer_CV .pdf" 
            download
            className="px-6 py-3 border border-blue-500 rounded-full text-white font-semibold hover:scale-110 hover:bg-blue-500 transition-all duration-300 shadow-lg inline-block text-center"
          >
            {t.downloadCV}
          </a>

        </div>

      </motion.div>
    </section>
  )
}