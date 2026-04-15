import { motion } from "motion/react";
import { ArrowRight, Mail, ExternalLink, Code, Layout, MessageSquare, Compass, Users } from "lucide-react";
import Chatbot from "./components/Chatbot";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function App() {
  const sections = [
    { id: 'hero', label: 'Intro' },
    { id: 'about', label: '01 Origin' },
    { id: 'manifesto', label: '02 Manifesto' },
    { id: 'projects', label: '03 Proof' },
    { id: 'chat', label: '04 Persona' },
    { id: 'contact', label: '05 Connect' },
  ];

  return (
    <div className="min-h-screen bg-bg selection:bg-primary/30">
      {/* Floating Navigation */}
      <nav className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-4">
        {sections.map((s) => (
          <a 
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center justify-end gap-3"
          >
            <span className="text-[10px] uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {s.label}
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-accent group-hover:scale-150 transition-all duration-300" />
          </a>
        ))}
      </nav>

      {/* 1. HERO SECTION */}
      <section id="hero" className="relative overflow-hidden">
        <motion.div 
          {...fadeInUp}
          className="z-10"
        >
          <div className="mb-8 inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-accent text-xs tracking-widest uppercase">
            Digital Persona v1.0
          </div>
          <h1 className="text-7xl md:text-9xl font-bold mb-6 tracking-tighter text-deep">王榆欣</h1>
          <p className="text-2xl md:text-4xl text-accent font-light mb-4">這不只是履歷，這是我的思考轉譯</p>
          <p className="text-gray-400 tracking-[0.5em] text-sm md:text-base uppercase mb-12">Narrative × Structure × Transformation</p>
          
          <div className="max-w-xl mb-12 text-gray-500 leading-relaxed text-lg">
            我一直在尋找一種方式，能讓內容不只是被「閱讀」，<br />
            而是被「理解」。在這裡，我將我的思考轉化為數位人格，<br />
            邀請你與我一同探索內容的深度。
          </div>

          <div className="flex flex-wrap gap-6">
            <a href="#chat" className="inline-flex items-center px-8 py-4 bg-accent text-white rounded-full hover:bg-accent/80 transition-all shadow-lg shadow-accent/20">
              <span>與我的數位人格對話</span>
              <MessageSquare className="w-5 h-5 ml-2" />
            </a>
            <a href="#about" className="inline-flex items-center group text-accent px-8 py-4">
              <span className="border-b border-accent/30 pb-1 group-hover:border-accent transition-all">探索我的故事</span>
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-2 transition-transform" />
            </a>
          </div>
        </motion.div>
        
        {/* Background decorative element */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none animate-pulse" />
      </section>

      {/* 2. NARRATIVE: THE ORIGIN */}
      <section id="about" className="bg-secondary/5">
        <div className="max-w-4xl">
          <motion.h2 
            {...fadeInUp}
            className="text-accent text-sm tracking-widest mb-12"
          >
            01 / ORIGIN
          </motion.h2>
          <div className="space-y-8 text-xl md:text-3xl leading-snug font-light text-deep/80">
            <motion.p {...fadeInUp}>一切都始於對故事的著迷。</motion.p>
            <motion.p {...fadeInUp}>
              我從小在童話與散文中長大，但我發現，<br />
              最吸引我的不是故事本身，而是<span className="text-deep font-normal italic">「建構世界的方式」</span>。
            </motion.p>
            
            <motion.p {...fadeInUp} className="text-gray-400 text-lg md:text-xl pt-10">後來我意識到，這個世界充滿了未被理解的資訊。</motion.p>
            
            <motion.div 
              {...fadeInUp}
              className="border-l-2 border-primary pl-8 space-y-4"
            >
              <p className="text-deep">我開始嘗試整理、重組、轉譯</p>
              <p className="text-deep">我發現，當內容被賦予正確的結構，它就能產生力量。</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. NARRATIVE: THE MANIFESTO */}
      <section id="manifesto" className="bg-bg">
        <div className="max-w-4xl">
          <motion.h2 
            {...fadeInUp}
            className="text-accent text-sm tracking-widest mb-12"
          >
            02 / MANIFESTO
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div {...fadeInUp} className="space-y-6">
              <h3 className="text-4xl font-bold text-deep">理解，<br />比資訊更重要</h3>
              <p className="text-gray-500 leading-relaxed">
                在資訊爆炸的時代，我們不缺內容，我們缺的是「理解」。<br />
                我的使命是縮短「知道」與「理解」之間的距離。
              </p>
            </motion.div>
            <motion.div {...fadeInUp} className="space-y-6">
              <h3 className="text-4xl font-bold text-deep">結構，<br />是感性的骨架</h3>
              <p className="text-gray-500 leading-relaxed">
                好的轉譯不只是翻譯，而是重新設計。<br />
                我將文學的感性融入邏輯的結構中，讓內容具備生命力。
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. PROJECTS: THE PROOF */}
      <section id="projects" className="h-auto py-32 bg-secondary/5">
        <div className="w-full">
          <motion.h2 
            {...fadeInUp}
            className="text-accent text-sm tracking-widest mb-16"
          >
            03 / THE PROOF
          </motion.h2>
          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {[
              {
                id: "01",
                tag: "敘事轉譯",
                title: "MV 創作與重構",
                desc: "將社會案件重構成具共鳴感的敘事，讓爭議轉化為理解的起點。",
                skills: ["敘事設計", "情境建構"],
                icon: <Layout className="w-5 h-5" />
              },
              {
                id: "02",
                tag: "思辨整理",
                title: "資訊分析與判斷",
                desc: "在資訊洪流中提煉核心價值，讓內容不再只是雜訊。",
                skills: ["資訊篩選", "結構整理"],
                icon: <Code className="w-5 h-5" />
              },
              {
                id: "03",
                tag: "邏輯表達",
                title: "辯論實務",
                desc: "在邏輯的交鋒中尋找溝通的最優解，建立多維度的思考模型。",
                skills: ["邏輯建構", "溝通能力"],
                icon: <MessageSquare className="w-5 h-5" />
              }
            ].map((project, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="glass-card p-10 rounded-3xl group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                  <span className="text-4xl font-bold text-primary">{project.id}</span>
                </div>
                <div className="text-accent mb-6">
                  {project.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-deep">{project.title}</h3>
                <p className="text-gray-500 text-sm mb-8 leading-relaxed">{project.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {project.skills.map((skill, j) => (
                    <span key={j} className="bg-primary/10 text-accent px-3 py-1 rounded-full text-[10px] font-medium tracking-wider uppercase">{skill}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. INTERACT: THE PERSONA */}
      <section id="chat" className="bg-bg">
        <motion.div 
          {...fadeInUp}
          className="max-w-4xl mx-auto w-full"
        >
          <div className="text-center mb-16">
            <h2 className="text-accent text-sm tracking-widest mb-4">04 / THE PERSONA</h2>
            <p className="text-4xl font-bold text-deep mb-4">與我的數位人格對話</p>
            <p className="text-gray-500">在這裡，你可以直接探索我的思考邏輯與性格。</p>
          </div>
          <Chatbot />
        </motion.div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section id="contact" className="text-center bg-secondary/5">
        <motion.div {...fadeInUp}>
          <h2 className="text-accent text-sm tracking-widest mb-12">05 / CONNECT</h2>
          <p className="text-xl md:text-2xl text-gray-400 mb-8 font-light">如果你也相信「理解」的力量，歡迎與我聯絡</p>
          <a 
            href="mailto:yuxin.22989@gmail.com" 
            className="text-3xl md:text-6xl font-bold text-deep hover:text-accent transition-all underline decoration-1 underline-offset-8 decoration-primary/30 hover:decoration-accent"
          >
            yuxin.22989@gmail.com
          </a>
          
          <div className="mt-48 flex flex-col items-center gap-6">
            <div className="flex gap-8 text-gray-400 text-sm">
              <a href="#" className="hover:text-deep transition-colors">LinkedIn</a>
              <a href="#" className="hover:text-deep transition-colors">Medium</a>
              <a href="#" className="hover:text-white transition-colors bg-deep text-white px-4 py-1 rounded-full">Resume PDF</a>
            </div>
            <div className="text-gray-400 text-[10px] tracking-[0.3em] uppercase">
              © 2024 WANG YU-XIN. A DIGITAL PERSONA EXPERIMENT.
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
