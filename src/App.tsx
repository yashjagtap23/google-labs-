import React from 'react';

const App: React.FC = () => {
  return (
    <div className="pb-32">
      <header className="p-6 md:p-10 flex flex-wrap justify-end gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
        <a className="hover:text-gray-900 dark:hover:text-white transition-colors flex items-center" href="#">
          Email <span className="material-icons text-xs ml-0.5">north_east</span>
        </a>
        <a className="hover:text-gray-900 dark:hover:text-white transition-colors flex items-center" href="#">
          LinkedIn <span className="material-icons text-xs ml-0.5">north_east</span>
        </a>
        <a className="hover:text-gray-900 dark:hover:text-white transition-colors flex items-center" href="#">
          Threads <span className="material-icons text-xs ml-0.5">north_east</span>
        </a>
        <a className="hover:text-gray-900 dark:hover:text-white transition-colors flex items-center" href="#">
          Twitter <span className="material-icons text-xs ml-0.5">north_east</span>
        </a>
      </header>

      <main className="max-w-6xl mx-auto px-6 md:px-10">
        <section className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-20">
          <div className="md:col-span-4">
            <h1 className="text-3xl font-medium mb-1">Addison James</h1>
            <p className="text-2xl text-gray-500 dark:text-gray-400">Product Designer</p>
          </div>
          <div className="md:col-span-8">
            <h2 className="text-4xl md:text-5xl font-medium leading-tight mb-6">
              I specialize in highly crafted UI, dynamic interactions, and ambiguous problems.
            </h2>
            <p className="text-xl text-gray-500 dark:text-gray-400">
              Experience Designer at Airbnb | Meta AI | ArtCenter
            </p>
          </div>
        </section>

        <div className="space-y-12">
          {/* Therma Case Study */}
          <div className="case-study-card bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden min-h-[500px] flex flex-col md:flex-row relative">
            <div className="p-10 md:p-16 flex flex-col justify-start md:w-1/2 z-10">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Therma</h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-sm">
                Designed the user interface and overall experience for a digital thermostat.
              </p>
              <a className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-fit text-gray-900 dark:text-white" href="#">
                Case Study
              </a>
            </div>
            <div className="relative flex-1 flex items-center justify-center p-6 md:p-0 overflow-hidden">
              <img
                alt="Sleek iPhone mockup showing orange thermostat interface"
                className="w-64 md:w-80 h-auto rounded-[3rem] shadow-2xl rotate-12 transform translate-x-12 translate-y-12 border-8 border-gray-900 dark:border-black"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB2f9fmVm5Cmcihz79LaUaNXf1-a-73RIy5DvJKEq7Hase7RDILwTdsZsLEvyCZg7R3UK5s2RxMs_KZ3Qcooi2FH5zcnJYxfFHC2XZ8OUxZbHIcZTFDgc7eLn44nobT9gq7xRd4SPwkFfAVUpbFt2R7s1ATIt2ePsnu5nMRBkOr9m8Q1mtN62Hl4NLW1B8j6AVL0m9KA6q_lYzfGm7s9A-1vicVJWYPKlsSNYVC0ayTLLEyBFzRHe1YCpvJj6R2FEybXwokyl-0Vj4"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-100 to-transparent dark:from-orange-900/20 opacity-50"></div>
            </div>
          </div>

          {/* Mars Markets Case Study */}
          <div className="case-study-card bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden min-h-[500px] flex flex-col md:flex-row-reverse relative">
            <div className="p-10 md:p-16 flex flex-col justify-start md:w-1/2 z-10">
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Mars Markets</h3>
              <p className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-sm">
                Startup in music + finance space. Worked 0-1 crafting full mobile UI and user experience.
              </p>
              <a className="inline-flex items-center justify-center px-6 py-2 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors w-fit text-gray-900 dark:text-white" href="#">
                Case Study
              </a>
            </div>
            <div className="relative flex-1 flex items-center justify-center p-6 md:p-0 overflow-hidden">
              <img
                alt="iPhone mockup showing a dark mode finance app UI"
                className="w-64 md:w-80 h-auto rounded-[3rem] shadow-2xl -rotate-6 transform -translate-x-12 translate-y-12 border-8 border-gray-900 dark:border-black"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQzymJEEiBjF0nioZvZysRj-2FRIm2erQzF6-EeVGoHysD2yf1vy0bBGt__S7a2LxQy0s2H7L-Q_PJNqnyWYnnB5H3nefHHgPjJJjTONySSfJMN44hGdSNVeZ1gorUA-0xl-rlELrsWtIqQb8thC9lhsyv2OEdkSaDNzL-9_ca5kze-Sj-Q02Io9mjqde4rFeEaEiijIsJHr_YVM-xX20FVGuVY8u_75fuJMIpbNg2wOxlSx8vj7IGELoqMoXxvXZUVTGlYFIEsl4"
              />
              <div className="absolute inset-0 bg-gradient-to-tl from-indigo-100 to-transparent dark:from-indigo-900/20 opacity-50"></div>
            </div>
          </div>
        </div>
      </main>

      <nav className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <div className="glass-nav rounded-full px-2 py-1.5 flex items-center gap-1 shadow-2xl border border-white/20 dark:border-white/10">
          <a className="px-6 py-2.5 rounded-full text-sm font-medium bg-white dark:bg-white text-black shadow-sm transition-all" href="#">Work</a>
          <a className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-all" href="#">About</a>
          <a className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-all" href="#">Contact</a>
          <a className="px-6 py-2.5 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/10 transition-all" href="#">Posts</a>
        </div>
      </nav>

      <footer className="mt-20 py-10 text-center text-sm text-gray-400">
        © 2024 Addison James. All rights reserved.
      </footer>
    </div>
  );
};

export default App;
