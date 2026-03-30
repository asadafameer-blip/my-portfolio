"use client"

import { motion } from "framer-motion"
import { useInView } from "react-intersection-observer"

export default function About({ lang = "en" }) {

  // Translations
  const translations = {
    en: {
      title: "About Me",
      description1: "I am a passionate Full Stack Developer with expertise in building modern, responsive web applications. With a strong foundation in both frontend and backend technologies, I create seamless digital experiences that combine aesthetics with functionality.",
      description2: "My journey in web development started with a curiosity for how things work on the internet. Today, I specialize in Next.js, React, Node.js, and modern UI frameworks. I believe in writing clean, maintainable code and staying updated with the latest industry trends.",
      description3: "When I'm not coding, I enjoy teaching mathematics and physics, which has sharpened my problem-solving skills and ability to explain complex concepts in simple terms."
    },
    ur: {
      title: "میرا تعارف",
      description1: "میں ایک پرجوش فل اسٹیک ڈویلپر ہوں جو جدید، ریسپانسیو ویب ایپلیکیشنز بنانے میں مہارت رکھتی ہوں۔ فرنٹ اینڈ اور بیک اینڈ ٹیکنالوجیز میں مضبوط بنیادوں کے ساتھ، میں ایسے ڈیجیٹل تجربات تخلیق کرتی ہوں جو جمالیات اور فعالیت کو یکجا کرتے ہیں۔",
      description2: "ویب ڈویلپمنٹ میں میرا سفر انٹرنیٹ پر چیزوں کے کام کرنے کے طریقے کے تجسس سے شروع ہوا۔ آج، میں Next.js، React، Node.js، اور جدید UI فریم ورکس میں مہارت رکھتی ہوں۔ میرا یقین ہے کہ صاف ستھرا، قابل برقرار کوڈ لکھنا اور صنعت کے تازہ ترین رجحانات سے باخبر رہنا ضروری ہے۔",
      description3: "جب میں کوڈنگ نہیں کر رہی ہوتی، تو مجھے ریاضی اور فزکس پڑھانے کا شوق ہے، جس نے میرے مسائل حل کرنے کی صلاحیتوں اور پیچیدہ تصورات کو آسان طریقے سے سمجھانے کی مہارت کو بہتر بنایا ہے۔"
    },
    fr: {
      title: "À propos de moi",
      description1: "Je suis une développeuse Full Stack passionnée avec une expertise dans la création d'applications web modernes et responsives. Avec une solide base dans les technologies frontend et backend, je crée des expériences numériques qui allient esthétique et fonctionnalité.",
      description2: "Mon parcours en développement web a commencé par la curiosité de comprendre comment les choses fonctionnent sur Internet. Aujourd'hui, je me spécialise dans Next.js, React, Node.js et les frameworks UI modernes. Je crois en l'écriture de code propre et maintenable et en restant à jour avec les dernières tendances de l'industrie.",
      description3: "Quand je ne code pas, j'aime enseigner les mathématiques et la physique, ce qui a perfectionné mes compétences en résolution de problèmes et ma capacité à expliquer des concepts complexes en termes simples."
    },
    zh: {
      title: "关于我",
      description1: "我是一名充满热情的全栈开发人员，擅长构建现代响应式Web应用程序。凭借在前端和后端技术方面的坚实基础，我创造了将美学与功能相结合的数字化体验。",
      description2: "我的Web开发之旅始于对互联网运作方式的好奇心。如今，我专注于Next.js、React、Node.js和现代UI框架。我相信编写干净、可维护的代码，并紧跟最新的行业趋势。",
      description3: "当我不编程时，我喜欢教授数学和物理，这提高了我的解决问题能力以及用简单术语解释复杂概念的能力。"
    },
    ar: {
      title: "عني",
      description1: "أنا مطورة Full Stack شغوفة ولدي خبرة في بناء تطبيقات ويب حديثة ومتجاوبة. مع أساس قوي في تقنيات الواجهة الأمامية والخلفية، أقوم بإنشاء تجارب رقمية تجمع بين الجماليات والوظائف.",
      description2: "بدأت رحلتي في تطوير الويب بدافع الفضول لمعرفة كيفية عمل الأشياء على الإنترنت. اليوم، أتخصص في Next.js و React و Node.js وأطر العمل الحديثة للواجهات. أؤمن بكتابة كود نظيف وقابل للصيانة والبقاء على اطلاع بأحدث اتجاهات الصناعة.",
      description3: "عندما لا أكون مشغولة بالبرمجة، أستمتع بتدريس الرياضيات والفيزياء، مما صقل مهاراتي في حل المشكلات وقدرتي على شرح المفاهيم المعقدة بعبارات بسيطة."
    }
  }

  const t = translations[lang] || translations.en

  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  // Stats data
  const stats = [
    { value: "3+", labelEn: "Years Experience", labelUr: "سال کا تجربہ", labelFr: "Ans d'expérience", labelZh: "年经验", labelAr: "سنوات من الخبرة" },
    { value: "20+", labelEn: "Projects Completed", labelUr: "مکمل شدہ پروجیکٹس", labelFr: "Projets réalisés", labelZh: "完成项目", labelAr: "مشاريع مكتملة" },
    { value: "15+", labelEn: "Happy Clients", labelUr: "خوش گاہک", labelFr: "Clients satisfaits", labelZh: "满意客户", labelAr: "عملاء سعداء" },
    { value: "24/7", labelEn: "Support", labelUr: "معاونت", labelFr: "Support", labelZh: "支持", labelAr: "الدعم" }
  ]

  const getStatLabel = (stat) => {
    switch(lang) {
      case 'ur': return stat.labelUr
      case 'fr': return stat.labelFr
      case 'zh': return stat.labelZh
      case 'ar': return stat.labelAr
      default: return stat.labelEn
    }
  }

  return (
    <section className="relative py-24 px-4 bg-gradient-to-b from-[#030014] to-black overflow-hidden">
      
      {/* Background Glow Effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl" />
      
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
            <span className="text-blue-500">{t.title.split(" ")[1] || t.title}</span>
          </motion.h2>
          
          <motion.div
            initial={{ width: 0 }}
            animate={inView ? { width: "80px" } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 bg-gradient-to-r from-blue-500 to-blue-300 mx-auto rounded-full"
          />
        </motion.div>

        {/* Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Image Placeholder with Animation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-300 rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-500" />
              <div className="relative bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-2xl p-8 border border-blue-500/30 backdrop-blur-sm">
                <div className="w-full h-80 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-blue-300 flex items-center justify-center">
                      <span className="text-5xl">👩‍💻</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">Sadaf Ameer</h3>
                    <p className="text-blue-400">Full Stack Developer</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - About Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-4"
          >
            <p className="text-gray-300 leading-relaxed text-lg">
              {t.description1}
            </p>
            <p className="text-gray-400 leading-relaxed">
              {t.description2}
            </p>
            <p className="text-gray-400 leading-relaxed">
              {t.description3}
            </p>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-blue-500/30 hover:border-blue-500 transition-all duration-300"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={inView ? { scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="text-3xl md:text-4xl font-bold text-blue-500 mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-gray-400 text-sm md:text-base">
                {getStatLabel(stat)}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Skills Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-3 mt-12"
        >
          {["Next.js", "React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "TypeScript", "Framer Motion"].map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
              whileHover={{ scale: 1.1 }}
              className="px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full text-blue-400 text-sm font-medium hover:border-blue-500 transition-all duration-300"
            >
              {skill}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}