import React from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Hero = () => {
  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center px-6 pt-16">

  {/* 🔥 Background Glowing Circles - Add these EXACTLY here */}
  <div className="absolute top-20 right-20 w-60 h-60 bg-blue-500 opacity-10 blur-3xl rounded-full"></div>
  <div className="absolute bottom-20 left-20 w-60 h-60 bg-purple-500 opacity-10 blur-3xl rounded-full"></div>
  {/* 🔥 End Glow Elements */}

  <motion.div
    initial={{ opacity: 0, y: 50 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
  >
    <h2 className="text-xl md:text-2xl text-accent mb-4 font-mono">Hello, I'm</h2>

    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-600">
      Sampriti Kalita
    </h1>

    <p className="text-secondary max-w-lg mx-auto text-lg mb-8">
     I’m a CSE student and Full Stack Developer who loves turning ideas into real-world applications. I work primarily with the MERN stack and Java, building fast, responsive interfaces and reliable backend systems. Beyond coding, I’m deeply interested in system design, operating systems, and writing clean, optimized code. I enjoy solving problems, improving performance, and continuously learning how to build better software.
    </p>

    <div className="flex justify-center space-x-6">
      <SocialLink href="https://github.com/Sampriti1" icon={<FaGithub />} />
      <SocialLink href="https://www.linkedin.com/in/sampriti-kalita-a49198250" icon={<FaLinkedin />} />
    </div>

    <div className="mt-8 flex space-x-4 justify-center">
      <a 
        href="/Sampriti_Kalita_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 bg-accent text-primary rounded-lg font-semibold hover:opacity-80 transition"
      >
        View Resume
      </a>

      <a 
        href="#projects"
        className="px-6 py-3 border border-accent text-accent rounded-lg hover:bg-accent hover:text-primary transition"
      >
        View Projects
      </a>
    </div>
  </motion.div>

</section>

  );
};

const SocialLink = ({ href, icon }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-3xl text-gray-400 hover:text-accent transition-transform transform hover:scale-110"
  >
    {icon}
  </a>
);

export default Hero;
