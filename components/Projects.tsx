"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"
import Image from "next/image"

export default function Projects({ lang = "en" }) {

  // Translations
  const translations = {
    en: {
      title: "My Projects",
      subtitle: "Some of my recent work",
      viewProject: "View Project",
      liveDemo: "Live Demo",
      sourceCode: "Source Code",
      technologies: "Technologies Used",
      features: "Key Features"
    },
    ur: {
      title: "میرے پروجیکٹس",
      subtitle: "میرے حالیہ کام میں سے کچھ",
      viewProject: "پروجیکٹ دیکھیں",
      liveDemo: "لائیو ڈیمو",
      sourceCode: "سورس کوڈ",
      technologies: "استعمال شدہ ٹیکنالوجیز",
      features: "اہم خصوصیات"
    },
    fr: {
      title: "Mes Projets",
      subtitle: "Quelques-uns de mes travaux récents",
      viewProject: "Voir le projet",
      liveDemo: "Démo en direct",
      sourceCode: "Code source",
      technologies: "Technologies utilisées",
      features: "Caractéristiques principales"
    },
    zh: {
      title: "我的项目",
      subtitle: "我最近的一些工作",
      viewProject: "查看项目",
      liveDemo: "现场演示",
      sourceCode: "源代码",
      technologies: "使用的技术",
      features: "主要特点"
    },
    ar: {
      title: "مشاريعي",
      subtitle: "بعض من أعمالي الأخيرة",
      viewProject: "عرض المشروع",
      liveDemo: "عرض مباشر",
      sourceCode: "الكود المصدري",
      technologies: "التقنيات المستخدمة",
      features: "الميزات الرئيسية"
    }
  }

  const t = translations[lang] || translations.en

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [imageErrors, setImageErrors] = useState({})

  // Projects data with local images - ALL THREE HAVE IMAGES
  const projects = [
    {
      id: 1,
      title: "Markazz Shop",
      category: "E-Commerce",
      description: {
        en: "Modern e-commerce platform with product management, cart functionality, and secure payments.",
        ur: "پروڈکٹ مینجمنٹ، کارٹ فنکشنلٹی، اور محفوظ ادائیگیوں کے ساتھ جدید ای کامرس پلیٹ فارم۔",
        fr: "Plateforme e-commerce moderne avec gestion des produits, fonctionnalité de panier et paiements sécurisés.",
        zh: "具有产品管理、购物车功能和安全支付的现代电子商务平台。",
        ar: "منصة تجارة إلكترونية حديثة مع إدارة المنتجات ووظائف سلة التسوق والمدفوعات الآمنة."
      },
      image: "/demo 1.png",
      technologies: ["Next.js", "Tailwind CSS", "MongoDB", "Stripe"],
      features: {
        en: ["Product Management", "Shopping Cart", "Payment Integration", "User Authentication"],
        ur: ["پروڈکٹ مینجمنٹ", "شاپنگ کارٹ", "ادائیگی انٹیگریشن", "یوزر تصدیق"],
        fr: ["Gestion des produits", "Panier d'achat", "Intégration des paiements", "Authentification utilisateur"],
        zh: ["产品管理", "购物车", "支付集成", "用户认证"],
        ar: ["إدارة المنتجات", "سلة التسوق", "تكامل الدفع", "مصادقة المستخدم"]
      },
      liveLink: "https://markazzshop.com",
      githubLink: "#",
      color: "from-blue-500 to-blue-600"
    },
    {
      id: 2,
      title: "Lazak Portfolio",
      category: "Portfolio",
      description: {
        en: "Creative portfolio website showcasing design skills and creative work with smooth animations.",
        ur: "تخلیقی پورٹ فولیو ویب سائٹ جو ڈیزائن کی مہارتوں اور تخلیقی کام کو ہموار اینیمیشنز کے ساتھ دکھاتی ہے۔",
        fr: "Site web de portfolio créatif présentant les compétences en design et le travail créatif avec des animations fluides.",
        zh: "创意作品集网站，通过流畅的动画展示设计技能和创意作品。",
        ar: "موقع ويب لمحفظة إبداعية يعرض مهارات التصميم والعمل الإبداعي مع رسوم متحركة سلسة."
      },
      image: "/demo2.png",
      technologies: ["React", "Framer Motion", "Tailwind CSS", "Next.js"],
      features: {
        en: ["Smooth Animations", "Responsive Design", "Interactive UI", "Modern Design"],
        ur: ["ہموار اینیمیشنز", "ریسپانسیو ڈیزائن", "انٹرایکٹو UI", "جدید ڈیزائن"],
        fr: ["Animations fluides", "Design responsive", "UI interactive", "Design moderne"],
        zh: ["流畅动画", "响应式设计", "交互式界面", "现代设计"],
        ar: ["رسوم متحركة سلسة", "تصميم متجاوب", "واجهة تفاعلية", "تصميم حديث"]
      },
      liveLink: "https://lazak.vercel.app",
      githubLink: "#",
      color: "from-purple-500 to-purple-600"
    },
    {
      id: 3,
      title: "Hamme.com.pk",
      category: "Business Website",
      description: {
        en: "Professional business website with modern design, services showcase, and contact functionality.",
        ur: "پیشہ ورانہ بزنس ویب سائٹ جس میں جدید ڈیزائن، سروسز شوکیس، اور رابطہ کی فعالیت ہے۔",
        fr: "Site Web professionnel d'entreprise avec design moderne, présentation des services et fonctionnalité de contact.",
        zh: "专业商业网站，具有现代设计、服务展示和联系功能。",
        ar: "موقع ويب تجاري احترافي بتصميم حديث وعرض الخدمات ووظيفة الاتصال."
      },
      image: "/demo3.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      features: {
        en: ["Responsive Design", "Contact Form", "Service Showcase", "Fast Loading"],
        ur: ["ریسپانسیو ڈیزائن", "کانٹیکٹ فارم", "سروسز شوکیس", "تیز لوڈنگ"],
        fr: ["Design responsive", "Formulaire de contact", "Présentation des services", "Chargement rapide"],
        zh: ["响应式设计", "联系表单", "服务展示", "快速加载"],
        ar: ["تصميم متجاوب", "نموذج اتصال", "عرض الخدمات", "تحميل سريع"]
      },
      liveLink: "https://hamme.com.pk",
      githubLink: "#",
      color: "from-green-500 to-green-600"
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0 }
  }

  const handleImageError = (projectId) => {
    setImageErrors(prev => ({ ...prev, [projectId]: true }))
  }

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-[#030014] to-black overflow-hidden">
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.1),transparent_50%)]" />
      
      <div className="container mx-auto max-w-6xl relative z-10">
        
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

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group relative"
            >
              <div className="relative bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-blue-500/30 hover:border-blue-500 transition-all duration-300 h-full">
                
                <div className="relative h-52 overflow-hidden bg-gradient-to-br from-gray-900 to-black">
                  {!imageErrors[project.id] ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                      onError={() => handleImageError(project.id)}
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${project.color} flex items-center justify-center`}>
                      <div className="text-center">
                        <div className="text-6xl mb-3">
                          {project.id === 1 && "🛍️"}
                          {project.id === 2 && "🎨"}
                          {project.id === 3 && "💼"}
                        </div>
                        <p className="text-white/80 text-sm font-medium">{project.category}</p>
                        <p className="text-white/60 text-xs mt-1">Website Preview</p>
                      </div>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full text-xs text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-blue-500"
                  >
                    🔗 {t.liveDemo}
                  </a>
                </div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                    <span className={`text-xs px-2 py-1 rounded-full bg-gradient-to-r ${project.color} text-white`}>
                      {project.category}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {project.description[lang] || project.description.en}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs bg-blue-500/20 text-blue-400 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 3 && (
                      <span className="px-2 py-1 text-xs bg-gray-500/20 text-gray-400 rounded-full">
                        +{project.technologies.length - 3}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex gap-3">
                    <motion.a
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg text-white text-sm font-semibold text-center hover:shadow-lg transition-shadow"
                    >
                      {t.liveDemo}
                    </motion.a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/50 rounded-full text-white font-semibold hover:border-blue-500 transition-all duration-300"
          >
            <span>🔗</span>
            {lang === 'en' ? "View All Projects on GitHub" : 
             lang === 'ur' ? "گٹ ہب پر تمام پروجیکٹس دیکھیں" :
             lang === 'fr' ? "Voir tous les projets sur GitHub" :
             lang === 'zh' ? "在GitHub上查看所有项目" :
             "عرض جميع المشاريع على GitHub"}
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}