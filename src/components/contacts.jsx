import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 max-w-4xl mx-auto text-center">
      
      <h2 className="text-4xl font-bold mb-8">
        Contact <span className="text-accent">Me</span>
      </h2>

      <p className="text-gray-300 max-w-xl mx-auto mb-10">
      I’m open to full-time roles, internships, freelance projects, and collaboration opportunities. Feel free to reach out—I’d love to connect.
      </p>

      {/* Contact Icons */}
      <div className="flex justify-center space-x-8 text-3xl mb-10">
        
        <a 
          href="mailto:sampritikalita1010@gmail.com" 
          className="text-gray-400 hover:text-accent transition-transform hover:scale-110"
        >
          <FaEnvelope />
        </a>

        <a 
          href="https://github.com/Sampriti1" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-accent transition-transform hover:scale-110"
        >
          <FaGithub />
        </a>

        <a 
          href="https://www.linkedin.com/in/sampriti-kalita-a49198250"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-400 hover:text-accent transition-transform hover:scale-110"
        >
          <FaLinkedin />
        </a>
      </div>

      {/* Email Button */}
      <a 
        href="mailto:sampritikalita1010@gmail.com"
        className="px-6 py-3 bg-accent text-primary rounded-lg font-semibold hover:opacity-80 transition"
      >
        Send Me an Email
      </a>
    
    </section>
  );
};

export default Contact;
