import React from 'react';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "RentItNow",
    desc: "A full stack rental marketplace website",
    tech: ["MongoDB", "Express", "React", "Node.js"],
      github: "https://github.com/Ash-art-arch/RentItNow.git",
  },
  {
    title: "TechTalks",
    desc: "A MERN stack blogging platform for Tech lovers",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    github: "https://github.com/Sampriti1/Tech-Talks.git",
  },
  {
    title: "Attendance System",
    desc: "Automated attendance using Python and Face Recognition.",
    tech: ["Python", "Flask", "OpenCV"],
       github: "https://github.com/Sampriti1/attendance.git",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-16 text-white">Featured <span className="text-accent">Projects</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div  
  key={index}
  whileHover={{ y: -10 }}
  className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 hover:border-accent transition-colors"
>   
  <h3 className="text-2xl font-bold mb-2 text-white">{project.title}</h3>
  <p className="text-gray-400 mb-4">{project.desc}</p>

  <div className="flex flex-wrap gap-2 mb-4">
    {project.tech.map((t, i) => (
      <span key={i} className="bg-gray-900 text-accent text-xs py-1 px-3 rounded-full border border-gray-700">
        {t}
      </span>
    ))}
  </div>

  <div className="flex space-x-4 mt-4">
    <a
      href={project.github}
      target="_blank"
      className="text-sm px-3 py-2 bg-gray-900 border border-gray-700 rounded-lg hover:bg-accent hover:text-primary transition"
    >
      GitHub
    </a>

    {project.demo && (
      <a
        href={project.demo}
        target="_blank"
        className="text-sm px-3 py-2 bg-accent text-primary rounded-lg hover:opacity-80 transition"
      >
        Live Demo
      </a>
    )}
  </div>
</motion.div>

        ))}
      </div>
    </section>
  );
};

export default Projects;