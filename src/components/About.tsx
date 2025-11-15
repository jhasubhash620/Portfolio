export default function About() {
  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-extrabold mb-6">
            <span className="text-gray-900 dark:text-white">About </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Me</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
          <div className="order-2 md:order-1">
            <div className="glass-strong rounded-3xl p-10 shadow-2xl hover:shadow-3xl transition-all duration-500 border border-gray-200/50 dark:border-gray-700/50">
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                Hello! I&apos;m a passionate full-stack developer with a love for
                creating elegant solutions to complex problems. I enjoy turning
                ideas into reality through clean, efficient code and intuitive
                user interfaces.
              </p>
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                When I&apos;m not coding, you can find me exploring new
                technologies, contributing to open-source projects, or enjoying
                a good cup of coffee while reading tech blogs.
              </p>
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed">
                I&apos;m always open to discussing new opportunities, interesting
                projects, or just having a chat about technology and development.
              </p>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl transform rotate-6 group-hover:rotate-12 transition-transform duration-500 blur-xl opacity-50"></div>
              <div className="relative glass-strong rounded-3xl p-8 shadow-2xl border border-gray-200/50 dark:border-gray-700/50">
                <div className="aspect-square bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
                  <span className="text-9xl filter drop-shadow-2xl">👨‍💻</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="group text-center glass-strong rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🎓</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Education
            </h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              Bachelor&apos;s in Computer Science
            </p>
          </div>
          <div className="group text-center glass-strong rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">💼</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Experience
            </h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              3+ Years of Development
            </p>
          </div>
          <div className="group text-center glass-strong rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-200/50 dark:border-gray-700/50">
            <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">🚀</div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
              Projects
            </h3>
            <p className="text-gray-600 dark:text-gray-400 font-medium">
              20+ Completed Projects
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

