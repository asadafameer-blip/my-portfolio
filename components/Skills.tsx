"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"

export default function Skills({ lang = "en" }) {

  // Translations
  const translations = {
    en: {
      title: "My Skills",
      subtitle: "Technologies I work with",
      frontend: "Frontend",
      backend: "Backend",
      database: "Database",
      tools: "Tools & Others",
      experience: "Experience"
    },
    ur: {
      title: "میری مہارتیں",
      subtitle: "ٹیکنالوجیز جن کے ساتھ کام کرتی ہوں",
      frontend: "فرنٹ اینڈ",
      backend: "بیک اینڈ",
      database: "ڈیٹا بیس",
      tools: "ٹولز اور دیگر",
      experience: "تجربہ"
    },
    fr: {
      title: "Mes Compétences",
      subtitle: "Technologies avec lesquelles je travaille",
      frontend: "Frontend",
      backend: "Backend",
      database: "Base de données",
      tools: "Outils et autres",
      experience: "Expérience"
    },
    zh: {
      title: "我的技能",
      subtitle: "我使用的技术",
      frontend: "前端",
      backend: "后端",
      database: "数据库",
      tools: "工具及其他",
      experience: "经验"
    },
    ar: {
      title: "مهاراتي",
      subtitle: "التقنيات التي أعمل معها",
      frontend: "الواجهة الأمامية",
      backend: "الواجهة الخلفية",
      database: "قاعدة البيانات",
      tools: "الأدوات وأخرى",
      experience: "الخبرة"
    }
  }

  const t = translations[lang] || translations.en

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Skills data with levels (1-100)
  const skillCategories = [
    {
      name: t.frontend,
      icon: "🎨",
      skills: [
        { name: "HTML5", level: 95, icon: "🌐" },
        { name: "CSS3", level: 90, icon: "🎨" },
        { name: "JavaScript", level: 88, icon: "⚡" },
        { name: "TypeScript", level: 85, icon: "📘" },
        { name: "React.js", level: 90, icon: "⚛️" },
        { name: "Next.js", level: 88, icon: "▲" },
        { name: "Tailwind CSS", level: 92, icon: "💨" }
      ]
    },
    {
      name: t.backend,
      icon: "⚙️",
      skills: [
        { name: "Node.js", level: 85, icon: "🟢" },
        { name: "Express.js", level: 85, icon: "🚂" },
        { name: "Python", level: 75, icon: "🐍" },
        { name: "REST APIs", level: 90, icon: "🔌" }
      ]
    },
    {
      name: t.database,
      icon: "🗄️",
      skills: [
        { name: "MongoDB", level: 85, icon: "🍃" },
        { name: "MySQL", level: 75, icon: "🐬" },
        { name: "PostgreSQL", level: 70, icon: "🐘" }
      ]
    },
    {
      name: t.tools,
      icon: "🛠️",
      skills: [
        { name: "Git & GitHub", level: 88, icon: "📊" },
        { name: "Figma", level: 80, icon: "🎨" },
        { name: "VS Code", level: 95, icon: "💻" },
        { name: "Vercel", level: 90, icon: "▲" }
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-black to-[#030014] overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="text-4xl md:text-5xl font-bold mb-4"
          >
            <span className="text-white">{t.title.split(" ")[0]}</span>{" "}
            <span className="text-blue-500">{t.title.split(" ")[1] || t.title.slice(t.title.indexOf(" "))}</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-gray-400 max-w-2xl mx-auto"
          >
            {t.subtitle}
          </motion.p>
          
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: "80px" } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-blue-300 mx-auto rounded-full mt-4"
          />
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 gap-8"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/30 hover:border-blue-500 transition-all duration-300"
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-3 border-b border-blue-500/30">
                <span className="text-3xl">{category.icon}</span>
                <h3 className="text-xl font-bold text-white">{category.name}</h3>
              </div>
              
              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 + skillIndex * 0.05 }}
                    className="group"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <span className="text-xl">{skill.icon}</span>
                        <span className="text-gray-300 font-medium group-hover:text-blue-400 transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-blue-400 text-sm font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="relative h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.2 + skillIndex * 0.05 }}
                        className="absolute h-full bg-gradient-to-r from-blue-500 to-blue-300 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-12"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-blue-500/30">
            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-white flex items-center justify-center gap-2">
                <span>🏆</span> {t.experience} <span>📈</span>
              </h3>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { year: "2026", text: "Full Stack Developer" },
                { year: "2025", text: "Advanced React" },
                { year: "2024", text: "Node.js Mastery" },
                { year: "2023", text: "Web Development" }
              ].map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.7 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-4 rounded-xl bg-blue-500/10 border border-blue-500/30"
                >
                  <div className="text-2xl font-bold text-blue-500">{item.year}</div>
                  <div className="text-sm text-gray-400 mt-1">{item.text}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Floating Skill Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {["Responsive Design", "API Integration", "Performance Optimization", "Clean Code", "Problem Solving", "Team Collaboration"].map((tag, index) => (
            <motion.span
              key={tag}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
              whileHover={{ scale: 1.1, y: -2 }}
              className="px-4 py-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium hover:border-blue-500 transition-all duration-300 cursor-pointer"
            >
              {tag}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}