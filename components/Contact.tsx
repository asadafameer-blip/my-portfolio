"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"
import { useState } from "react"
import { FaWhatsapp, FaInstagram, FaFacebook, FaLinkedin, FaGithub, FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from "react-icons/fa"

export default function Contact({ lang = "en" }) {

  // Translations
  const translations = {
    en: {
      title: "Contact Me",
      subtitle: "Get in touch with me",
      getInTouch: "Get In Touch",
      email: "Email",
      phone: "Phone",
      location: "Location",
      socialLinks: "Social Links",
      sendMessage: "Send me a message",
      name: "Your Name",
      emailPlaceholder: "Your Email",
      message: "Your Message",
      send: "Send Message",
      sending: "Sending...",
      success: "Message sent successfully!",
      error: "Something went wrong. Please try again.",
      available: "Available for work"
    },
    ur: {
      title: "رابطہ کریں",
      subtitle: "مجھ سے رابطہ کریں",
      getInTouch: "رابطہ کریں",
      email: "ای میل",
      phone: "فون",
      location: "مقام",
      socialLinks: "سوشل لنکس",
      sendMessage: "مجھے پیغام بھیجیں",
      name: "آپ کا نام",
      emailPlaceholder: "آپ کی ای میل",
      message: "آپ کا پیغام",
      send: "پیغام بھیجیں",
      sending: "بھیجا جا رہا ہے...",
      success: "پیغام کامیابی سے بھیج دیا گیا!",
      error: "کچھ غلط ہو گیا۔ براہ کرم دوبارہ کوشش کریں۔",
      available: "کام کے لیے دستیاب"
    },
    fr: {
      title: "Contactez-moi",
      subtitle: "Entrez en contact avec moi",
      getInTouch: "Entrez en contact",
      email: "E-mail",
      phone: "Téléphone",
      location: "Emplacement",
      socialLinks: "Liens sociaux",
      sendMessage: "Envoyez-moi un message",
      name: "Votre nom",
      emailPlaceholder: "Votre e-mail",
      message: "Votre message",
      send: "Envoyer le message",
      sending: "Envoi en cours...",
      success: "Message envoyé avec succès!",
      error: "Quelque chose s'est mal passé. Veuillez réessayer.",
      available: "Disponible pour le travail"
    },
    zh: {
      title: "联系我",
      subtitle: "与我取得联系",
      getInTouch: "取得联系",
      email: "电子邮件",
      phone: "电话",
      location: "位置",
      socialLinks: "社交链接",
      sendMessage: "给我发消息",
      name: "您的姓名",
      emailPlaceholder: "您的电子邮件",
      message: "您的消息",
      send: "发送消息",
      sending: "发送中...",
      success: "消息发送成功！",
      error: "出了点问题。请重试。",
      available: "可接受工作"
    },
    ar: {
      title: "اتصل بي",
      subtitle: "تواصل معي",
      getInTouch: "تواصل معي",
      email: "البريد الإلكتروني",
      phone: "الهاتف",
      location: "الموقع",
      socialLinks: "روابط التواصل",
      sendMessage: "أرسل لي رسالة",
      name: "اسمك",
      emailPlaceholder: "بريدك الإلكتروني",
      message: "رسالتك",
      send: "إرسال الرسالة",
      sending: "جاري الإرسال...",
      success: "تم إرسال الرسالة بنجاح!",
      error: "حدث خطأ ما. يرجى المحاولة مرة أخرى.",
      available: "متاح للعمل"
    }
  }

  const t = translations[lang] || translations.en

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  })

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: false
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus({ submitting: true, success: false, error: false })

    try {
      // Using FormSubmit.co for free email service
      const response = await fetch("https://formsubmit.co/ajax/asadafameer@gmail.com", {
        method: "POST",
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New message from ${formData.name}`,
          _template: "table",
          _captcha: "false"
        })
      })

      if (response.ok) {
        setStatus({ submitting: false, success: true, error: false })
        setFormData({ name: "", email: "", message: "" })
        setTimeout(() => setStatus({ submitting: false, success: false, error: false }), 5000)
      } else {
        throw new Error("Failed to send")
      }
    } catch (error) {
      console.error("Error sending message:", error)
      setStatus({ submitting: false, success: false, error: true })
      setTimeout(() => setStatus({ submitting: false, success: false, error: false }), 5000)
    }
  }

  // Contact information
  const contactInfo = [
    {
      icon: <FaEnvelope className="text-2xl" />,
      title: t.email,
      value: "asadafameer@gmail.com",
      link: "mailto:asadafameer@gmail.com"
    },
    {
      icon: <FaPhoneAlt className="text-2xl" />,
      title: t.phone,
      value: "+92 329 5806515",
      link: "tel:+923295806515"
    },
    {
      icon: <FaMapMarkerAlt className="text-2xl" />,
      title: t.location,
      value: "Pakistan",
      link: "#"
    }
  ]

  // Social links with YOUR actual profiles
  const socialLinks = [
    {
      name: "WhatsApp",
      icon: <FaWhatsapp />,
      link: "https://wa.me/923295806515",
      color: "hover:text-green-500",
      bgColor: "hover:bg-green-500/20"
    },
    {
      name: "Instagram",
      icon: <FaInstagram />,
      link: "https://instagram.com/29.ameer.123455",
      color: "hover:text-pink-500",
      bgColor: "hover:bg-pink-500/20"
    },
    {
      name: "Facebook",
      icon: <FaFacebook />,
      link: "https://www.facebook.com/profile.php?id=61579831676376",
      color: "hover:text-blue-600",
      bgColor: "hover:bg-blue-600/20"
    },
    {
      name: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/sadaf-ameer-654864386",
      color: "hover:text-blue-400",
      bgColor: "hover:bg-blue-400/20"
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
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-black to-[#030014] overflow-hidden">
      
      {/* Background Effects */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom,rgba(59,130,246,0.1),transparent_50%)]" />
      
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

        {/* Contact Grid */}
        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left Side - Contact Info & Social Links */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Available Badge */}
            <motion.div variants={itemVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-green-400 text-sm">{t.available}</span>
              </div>
            </motion.div>

            {/* Contact Info Cards */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className="text-2xl font-bold text-white mb-4">{t.getInTouch}</h3>
              {contactInfo.map((info, index) => (
                <motion.a
                  key={index}
                  href={info.link}
                  target={info.link !== "#" ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-blue-500/30 hover:border-blue-500 transition-all duration-300 group"
                >
                  <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">{info.title}</p>
                    <p className="text-white font-medium">{info.value}</p>
                  </div>
                </motion.a>
              ))}
            </motion.div>

            {/* Social Links */}
            <motion.div variants={itemVariants}>
              <h3 className="text-2xl font-bold text-white mb-4">{t.socialLinks}</h3>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-14 h-14 bg-white/5 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl text-gray-400 ${social.color} ${social.bgColor} border border-blue-500/30 hover:border-transparent transition-all duration-300`}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? "visible" : "hidden"}
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/30"
          >
            <h3 className="text-2xl font-bold text-white mb-6">{t.sendMessage}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-gray-400 mb-2 text-sm">{t.name}</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label className="block text-gray-400 mb-2 text-sm">{t.emailPlaceholder}</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="john@example.com"
                />
              </div>
              
              <div>
                <label className="block text-gray-400 mb-2 text-sm">{t.message}</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 bg-black/40 border border-blue-500/30 rounded-lg text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>
              
              <motion.button
                type="submit"
                disabled={status.submitting}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-lg text-white font-semibold transition-all duration-300 ${
                  status.submitting 
                    ? 'bg-gray-500 cursor-not-allowed' 
                    : 'bg-gradient-to-r from-blue-500 to-blue-600 hover:shadow-lg'
                }`}
              >
                {status.submitting ? t.sending : t.send}
              </motion.button>
              
              {status.success && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-center text-sm p-2 bg-green-500/10 rounded-lg border border-green-500/30"
                >
                  ✅ {t.success}
                </motion.div>
              )}
              
              {status.error && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-center text-sm p-2 bg-red-500/10 rounded-lg border border-red-500/30"
                >
                  ❌ {t.error}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12 pt-8 border-t border-blue-500/30"
        >
         
        </motion.div>
      </div>
    </section>
  )
}