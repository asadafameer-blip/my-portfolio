"use client"

import { motion } from "framer-motion"
import { 
  FaWhatsapp, 
  FaInstagram, 
  FaFacebookF,
  FaLinkedinIn,
  FaEnvelope, 
  FaPhoneAlt, 
  FaMapMarkerAlt 
} from "react-icons/fa"

interface FooterProps {
  lang?: string
}

export default function Footer({ lang = "en" }: FooterProps) {

  const translations = {
    en: {
      quickLinks: "Quick Links",
      services: "Services",
      contact: "Contact",
      newsletter: "Newsletter",
      subscribe: "Subscribe",
      emailPlaceholder: "Your email address",
      copyright: "All rights reserved.",
      designedBy: "Designed & Developed by",
      webDev: "Web Development",
      uiDesign: "UI/UX Design",
      consulting: "IT Consulting",
      support: "24/7 Support"
    },
    ur: {
      quickLinks: "فوری لنکس",
      services: "خدمات",
      contact: "رابطہ",
      newsletter: "نیوز لیٹر",
      subscribe: "سبسکرائب کریں",
      emailPlaceholder: "آپ کا ای میل ایڈریس",
      copyright: "جملہ حقوق محفوظ ہیں۔",
      designedBy: "ڈیزائن اور ڈویلپمنٹ",
      webDev: "ویب ڈویلپمنٹ",
      uiDesign: "UI/UX ڈیزائن",
      consulting: "آئی ٹی کنسلٹنگ",
      support: "24/7 سپورٹ"
    },
    fr: {
      quickLinks: "Liens rapides",
      services: "Services",
      contact: "Contact",
      newsletter: "Newsletter",
      subscribe: "S'abonner",
      emailPlaceholder: "Votre adresse e-mail",
      copyright: "Tous droits réservés.",
      designedBy: "Conçu et développé par",
      webDev: "Développement Web",
      uiDesign: "Design UI/UX",
      consulting: "Conseil IT",
      support: "Support 24/7"
    },
    zh: {
      quickLinks: "快速链接",
      services: "服务",
      contact: "联系",
      newsletter: "新闻通讯",
      subscribe: "订阅",
      emailPlaceholder: "您的电子邮件地址",
      copyright: "版权所有。",
      designedBy: "设计与开发",
      webDev: "网页开发",
      uiDesign: "UI/UX设计",
      consulting: "IT咨询",
      support: "24/7支持"
    },
    ar: {
      quickLinks: "روابط سريعة",
      services: "الخدمات",
      contact: "اتصل",
      newsletter: "النشرة الإخبارية",
      subscribe: "اشترك",
      emailPlaceholder: "عنوان بريدك الإلكتروني",
      copyright: "جميع الحقوق محفوظة.",
      designedBy: "تصميم وتطوير",
      webDev: "تطوير الويب",
      uiDesign: "تصميم UI/UX",
      consulting: "استشارات تقنية",
      support: "دعم 24/7"
    }
  }

  const t = translations[lang as keyof typeof translations] || translations.en

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" }
  ]

  const services = [
    { name: t.webDev, icon: "💻" },
    { name: t.uiDesign, icon: "🎨" },
    { name: t.consulting, icon: "📊" },
    { name: t.support, icon: "🛡️" }
  ]

  const socialLinks = [
    { icon: <FaWhatsapp className="w-5 h-5" />, link: "https://wa.me/923295806515", color: "hover:text-green-500", name: "WhatsApp" },
    { icon: <FaInstagram className="w-5 h-5" />, link: "https://instagram.com/29.ameer.123455", color: "hover:text-pink-500", name: "Instagram" },
    { icon: <FaFacebookF className="w-5 h-5" />, link: "https://www.facebook.com/profile.php?id=61579831676376", color: "hover:text-blue-600", name: "Facebook" },
    { icon: <FaLinkedinIn className="w-5 h-5" />, link: "https://www.linkedin.com/in/sadaf-ameer-654864386", color: "hover:text-blue-400", name: "LinkedIn" }
  ]

  const handleSubscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const email = formData.get("email")
    if (email) {
      alert(`Thank you for subscribing! (${email})`)
      e.currentTarget.reset()
    }
  }

  const smoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetId = href.substring(1)
    const targetElement = document.getElementById(targetId)
    
    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth"
      })
    }
  }

  return (
    <footer className="relative bg-gradient-to-b from-[#030014] to-black border-t border-blue-500/30 overflow-hidden">
      
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.05),transparent_70%)]" />
      
      <div className="container mx-auto px-4 py-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold">
              <span className="text-white">Sadaf</span>
              <span className="text-blue-500"> Ameer</span>
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              Full Stack Developer creating modern, responsive web applications with cutting-edge technologies.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`w-9 h-9 bg-white/5 rounded-full flex items-center justify-center text-gray-400 ${social.color} transition-all duration-300 hover:bg-white/10`}
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h3 className="text-white font-semibold text-lg">{t.quickLinks}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    onClick={(e) => smoothScroll(e, link.href)}
                    className="text-gray-400 hover:text-blue-500 transition-colors text-sm flex items-center gap-2 group cursor-pointer"
                  >
                    <span className="w-0 group-hover:w-2 h-0.5 bg-blue-500 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-4"
          >
            <h3 className="text-white font-semibold text-lg">{t.services}</h3>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="text-gray-400 text-sm flex items-center gap-2">
                  <span>{service.icon}</span>
                  {service.name}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4"
          >
            <h3 className="text-white font-semibold text-lg">{t.newsletter}</h3>
            <p className="text-gray-400 text-sm">Subscribe to get updates on my latest projects!</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                name="email"
                placeholder={t.emailPlaceholder}
                required
                className="px-4 py-2 bg-black/40 border border-blue-500/30 rounded-lg text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg text-white text-sm font-semibold"
              >
                {t.subscribe}
              </motion.button>
            </form>
          </motion.div>
        </div>
        
        <div className="border-t border-blue-500/30 my-6" />
        
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Sadaf Ameer. {t.copyright}
          </p>
          <p className="text-gray-500 text-sm">
            {t.designedBy}{" "}
            <span className="text-blue-500 font-semibold">Sadaf Ameer</span>
          </p>
          <div className="flex gap-4 text-xs text-gray-500">
            <a href="#" className="hover:text-blue-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-blue-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}