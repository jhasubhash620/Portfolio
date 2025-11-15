export default function Projects() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce platform with user authentication, payment processing, and admin dashboard. Built with Next.js, Node.js, and MongoDB.",
      technologies: ["Next.js", "Node.js", "MongoDB", "Stripe"],
      image: "🛒",
      link: "#",
      github: "#",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      technologies: ["React", "TypeScript", "Firebase", "Tailwind CSS"],
      image: "📋",
      link: "#",
      github: "#",
    },
    {
      title: "Weather Dashboard",
      description:
        "A beautiful weather dashboard that displays current weather conditions, forecasts, and weather maps. Includes location-based weather updates.",
      technologies: ["React", "API Integration", "Charts.js", "CSS"],
      image: "🌤️",
      link: "#",
      github: "#",
    },
    {
      title: "Social Media Analytics",
      description:
        "An analytics dashboard for social media metrics with data visualization, reporting, and insights. Built for tracking engagement and growth.",
      technologies: ["Next.js", "Python", "PostgreSQL", "D3.js"],
      image: "📊",
      link: "#",
      github: "#",
    },
    {
      title: "Chat Application",
      description:
        "A real-time chat application with multiple rooms, file sharing, and emoji support. Features include message history and user presence indicators.",
      technologies: ["React", "Socket.io", "Node.js", "Express"],
      image: "💬",
      link: "#",
      github: "#",
    },
    {
      title: "Portfolio Website",
      description:
        "A responsive portfolio website showcasing projects, skills, and experience. Built with modern design principles and smooth animations.",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
      image: "🎨",
      link: "#",
      github: "#",
    },
  ];

  return (
    <section
      id="projects"
      className="py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl sm:text-6xl font-extrabold mb-6">
            <span className="text-gray-900 dark:text-white">My </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Projects</span>
          </h2>
          <div className="w-32 h-1.5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills and
            experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group glass-strong rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border border-gray-200/50 dark:border-gray-700/50"
            >
              <div className="relative bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-10 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-colors duration-300"></div>
                <span className="text-7xl relative z-10 transform group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500 filter drop-shadow-2xl">
                  {project.image}
                </span>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-lg border border-blue-200 dark:border-blue-800"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn flex-1 text-center px-4 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                  >
                    Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center px-4 py-3 glass border border-gray-300 dark:border-gray-600 text-gray-800 dark:text-white rounded-xl font-semibold hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 transform hover:scale-105"
                  >
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

