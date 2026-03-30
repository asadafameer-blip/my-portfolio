"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function Navbar({ lang, setLang }) {
  const [mounted, setMounted] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("home")

  // زبان کے مطابق متن
  const translations = {
    en: {
      home: "Home",
      about: "About",
      skills: "Skills",
      projects: "Projects",
      contact: "Contact",
      selectLang: "Select Language"
    },
    ur: {
      home: "ہوم",
      about: "تعارف",
      skills: "مہارتیں",
      projects: "پروجیکٹس",
      contact: "رابطہ",
      selectLang: "زبان منتخب کریں"
    },
    fr: {
      home: "Accueil",
      about: "À propos",
      skills: "Compétences",
      projects: "Projets",
      contact: "Contact",
      selectLang: "Choisir la langue"
    },
    zh: {
      home: "首页",
      about: "关于",
      skills: "技能",
      projects: "项目",
      contact: "联系",
      selectLang: "选择语言"
    },
    ar: {
      home: "الرئيسية",
      about: "عني",
      skills: "المهارات",
      projects: "المشاريع",
      contact: "اتصل",
      selectLang: "اختر اللغة"
    }
  }

  const menuItems = [
    { href: "#home", key: "home" },
    { href: "#about", key: "about" },
    { href: "#skills", key: "skills" },
    { href: "#projects", key: "projects" },
    { href: "#contact", key: "contact" }
  ]

  useEffect(() => {
    setMounted(true)
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      
      // Active section detection
      const sections = menuItems.map(item => item.href.substring(1))
      const scrollPosition = window.scrollY + 100
      
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Smooth scroll function
  const smoothScroll = (e, href) => {
    e.preventDefault()
    const targetId = href.substring(1)
    const targetElement = document.getElementById(targetId)
    
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      })
      setMenuOpen(false)
    }
  }

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [menuOpen])

  if (!mounted) return null

  const t = translations[lang]

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-black/90 backdrop-blur-md border-b border-blue-500/30 py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          {/* Logo */}
          <motion.a
            href="#home"
            onClick={(e) => smoothScroll(e, "#home")}
            whileHover={{ scale: 1.05 }}
            className="relative cursor-pointer"
          >
            <h1 className="text-xl md:text-2xl font-bold">
              <span className="text-white">Sadaf</span>
              <span className="text-blue-500"> Ameer</span>
            </h1>
            <motion.div
              className="absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r from-blue-500 to-blue-300"
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </motion.a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6 lg:gap-8">
            <ul className="flex gap-6 lg:gap-8 font-medium">
              {menuItems.map((item, index) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <motion.a
                    href={item.href}
                    onClick={(e) => smoothScroll(e, item.href)}
                    className={`relative group transition-colors ${
                      activeSection === item.key 
                        ? 'text-blue-500' 
                        : 'text-gray-300 hover:text-blue-500'
                    }`}
                    whileHover={{ y: -2 }}
                  >
                    {t[item.key]}
                    <motion.span
                      className={`absolute -bottom-1 left-0 h-0.5 bg-blue-500 transition-all duration-300 ${
                        activeSection === item.key ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />
                  </motion.a>
                </motion.li>
              ))}
            </ul>

            {/* Language Selector */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 }}
              className="relative"
            >
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value)}
                className="bg-black/60 backdrop-blur-sm border border-blue-500/30 text-white px-3 py-2 rounded-lg appearance-none cursor-pointer hover:border-blue-500 transition-colors outline-none text-sm"
                style={{ paddingRight: '2rem' }}
              >
                <option value="en" className="bg-black">🇬🇧 English</option>
                <option value="ur" className="bg-black">🇵🇰 اردو</option>
                <option value="fr" className="bg-black">🇫🇷 Français</option>
                <option value="zh" className="bg-black">🇨🇳 中文</option>
                <option value="ar" className="bg-black">🇸🇦 العربية</option>
              </select>
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-blue-500 pointer-events-none text-xs">
                ▼
              </div>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden relative w-10 h-10 flex items-center justify-center"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            <div className="absolute inset-0 bg-blue-500/20 rounded-lg" />
            <div className="relative w-6 h-5 flex flex-col justify-between">
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white rounded-full transition-all duration-300"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-full h-0.5 bg-white rounded-full transition-all duration-300"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                className="w-full h-0.5 bg-white rounded-full transition-all duration-300"
              />
            </div>
          </motion.button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-40 md:hidden"
              onClick={() => setMenuOpen(false)}
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 w-80 h-full bg-gradient-to-b from-gray-900 to-black border-l border-blue-500/30 z-50 md:hidden overflow-y-auto shadow-2xl"
            >
              <div className="p-6 pt-24">
                {/* Close Button */}
                <button
                  onClick={() => setMenuOpen(false)}
                  className="absolute top-6 right-6 text-gray-400 hover:text-white text-2xl"
                >
                  ✕
                </button>

                {/* Navigation Links */}
                <div className="space-y-4 mb-8">
                  {menuItems.map((item, index) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      onClick={(e) => smoothScroll(e, item.href)}
                      className={`block text-lg font-medium transition-colors py-2 ${
                        activeSection === item.key
                          ? 'text-blue-500 border-l-4 border-blue-500 pl-3'
                          : 'text-gray-300 hover:text-blue-500 pl-4 hover:pl-3 hover:border-l-4 hover:border-blue-500'
                      }`}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {t[item.key]}
                    </motion.a>
                  ))}
                </div>

                {/* Divider */}
                <div className="border-t border-blue-500/30 my-6" />

                {/* Language Selector */}
                <div className="space-y-3">
                  <label className="text-sm text-gray-400 block">{t.selectLang}</label>
                  <select
                    value={lang}
                    onChange={(e) => setLang(e.target.value)}
                    className="w-full bg-black/60 backdrop-blur-sm border border-blue-500/30 text-white px-4 py-3 rounded-lg appearance-none cursor-pointer hover:border-blue-500 transition-colors outline-none"
                  >
                    <option value="en" className="bg-black">🇬🇧 English</option>
                    <option value="ur" className="bg-black">🇵🇰 اردو</option>
                    <option value="fr" className="bg-black">🇫🇷 Français</option>
                    <option value="zh" className="bg-black">🇨🇳 中文</option>
                    <option value="ar" className="bg-black">🇸🇦 العربية</option>
                  </select>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}