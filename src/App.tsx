import React from 'react';
import { motion } from 'framer-motion';

const App: React.FC = () => {
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, ease: "easeOut" }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const scrollReveal = {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-100px" },
    transition: { duration: 0.8, ease: "easeOut" }
  };

  return (
    <div className="pb-32 overflow-x-hidden">
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="p-6 md:p-10 flex flex-wrap justify-end gap-6 text-sm font-medium text-gray-500 dark:text-gray-400"
      >
        {['Email', 'LinkedIn', 'Threads', 'Twitter'].map((link) => (
          <a key={link} className="hover:text-gray-900 dark:hover:text-white transition-colors flex items-center" href="#">
            {link} <span className="material-icons text-xs ml-0.5">north_east</span>
          </a>
        ))}
      </motion.header>

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        <motion.section
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20"
        >
          <motion.div variants={fadeInUp} className="md:col-span-4">
            <h1 className="text-3xl font-medium mb-1">Addison James</h1>
            <p className="text-2xl text-gray-500 dark:text-gray-400">Product Designer</p>
          </motion.div>
          <div className="md:col-span-8">
            <motion.h2
              variants={fadeInUp}
              className="text-4xl md:text-5xl font-medium leading-tight mb-6"
            >
              I specialize in highly crafted UI, dynamic interactions, and ambiguous problems.
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              className="text-xl text-gray-500 dark:text-gray-400"
            >
              Experience Designer at Airbnb | Meta AI | ArtCenter
            </motion.p>
          </div>
        </motion.section>

        <div className="space-y-12">
          {/* Therma Case Study */}
          <motion.div
            {...scrollReveal}
            whileHover={{ y: -5 }}
            className="case-study-card bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden min-h-[500px] flex flex-col md:flex-row relative cursor-pointer group"
          >
            <div className="p-10 md:p-16 flex flex-col justify-start md:w-1/2 z-10">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Therma</h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-sm">
                Designed the user interface and overall experience for a digital thermostat.
              </p>
              <a className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium group-hover:bg-gray-50 dark:group-hover:bg-gray-800 transition-colors w-fit text-gray-900 dark:text-white" href="#">
                Case Study
              </a>
            </div>
            <div className="relative flex-1 flex items-center justify-center p-6 md:p-0 overflow-hidden">
              <motion.img
                initial={{ rotate: 12, x: 50, y: 50 }}
                whileInView={{ rotate: 12, x: 40, y: 40 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                alt="Sleek iPhone mockup showing orange thermostat interface"
                className="w-64 md:w-80 h-auto rounded-[3rem] shadow-2xl border-8 border-gray-900 dark:border-black"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2f9fmVm5Cmcihz79LaUaNXf1-a-73RIy5DvJKEq7Hase7RDILwTdsZsLEvyCZg7R3UK5s2RxMs_KZ3Qcooi2FH5zcnJYxfFHC2XZ8OUxZbHIcZTFDgc7eLn44nobT9gq7xRd4SPwkFfAVUpbFt2R7s1ATIt2ePsnu5nMRBkOr9m8Q1mtN62Hl4NLW1B8j6AVL0m9KA6q_lYzfGm7s9A-1vicVJWYPKlsSNYVC0ayTLLEyBFzRHe1YCpvJj6R2FEybXwokyl-0Vj4"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-100 to-transparent dark:from-orange-900/20 opacity-50"></div>
            </div>
          </motion.div>

          {/* Mars Markets Case Study */}
          <motion.div
            {...scrollReveal}
            whileHover={{ y: -5 }}
            className="case-study-card bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden min-h-[500px] flex flex-col md:flex-row-reverse relative cursor-pointer group"
          >
            <div className="p-10 md:p-16 flex flex-col justify-start md:w-1/2 z-10">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Mars Markets</h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-sm">
                Startup in music + finance space. Worked 0-1 crafting full mobile UI and user experience.
              </p>
              <a className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium group-hover:bg-gray-50 dark:group-hover:bg-gray-800 transition-colors w-fit text-gray-900 dark:text-white" href="#">
                Case Study
              </a>
            </div>
            <div className="relative flex-1 flex items-center justify-center p-6 md:p-0 overflow-hidden">
              <motion.img
                initial={{ rotate: -6, x: -50, y: 50 }}
                whileInView={{ rotate: -6, x: -40, y: 40 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                alt="iPhone mockup showing a dark mode finance app UI"
                className="w-64 md:w-80 h-auto rounded-[3rem] shadow-2xl border-8 border-gray-900 dark:border-black"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQzymJEEiBjF0nioZvZysRj-2FRIm2erQzF6-EeVGoHysD2yf1vy0bBGt__S7a2LxQy0s2H7L-Q_PJNqnyWYnnB5H3nefHHgPjJJjTONySSfJMN44hGdSNVeZ1gorUA-0xl-rlELrsWtIqQb8thC9lhsyv2OEdkSaDNzL-9_ca5kze-Sj-Q02Io9mjqde4rFeEaEiijIsJHr_YVM-xX20FVGuVY8u_75fuJMIpbNg2wOxlSx8vj7IGELoqMoXxvXZUVTGlYFIEsl4"
              />
              <div className="absolute inset-0 bg-gradient-to-tl from-indigo-100 to-transparent dark:from-indigo-900/20 opacity-50"></div>
            </div>
          </motion.div>
        </div>
      </main>

      <motion.nav
        initial={{ opacity: 0, y: 50, x: "-50%" }}
        animate={{ opacity: 1, y: 0, x: "-50%" }}
        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
        className="fixed bottom-8 left-1/2 z-50"
      >
        <div className="glass-nav rounded-full px-2 py-1.5 flex items-center gap-1 shadow-2xl border border-white/20 dark:border-white/10">
          <a className="px-6 py-2.5 rounded-full text-sm font-medium bg-white dark:bg-white text-black shadow-sm transition-all" href="#">Work</a>
          <a className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-all" href="#">About</a>
          <a className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-all" href="#">Contact</a>
          <a className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-all" href="#">Posts</a>
        </div>
      </motion.nav>

      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 py-10 text-center text-sm text-gray-400"
      >
        © 2024 Addison James. All rights reserved.
      </motion.footer>
    </div>
  );
};

export default App;
