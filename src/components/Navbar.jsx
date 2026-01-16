import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full backdrop-blur-md bg-opacity-70 bg-primary z-50 py-4 border-b border-gray-800">
      <div className="container mx-auto flex justify-between items-center px-6">
        <motion.h1 
          initial={{ opacity: 0, x: -50 }} 
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold text-accent font-mono"
        >
          &lt;Sampriti Kalita/&gt;
        </motion.h1>
        <ul className="flex space-x-6 text-sm font-medium">
          {['About', 'Projects', 'Contact'].map((item) => (
            <li key={item}>
              <a
  href={`#${item.toLowerCase()}`}
  className="relative hover:text-accent transition"
>
  {item}
  <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-accent transition-all duration-300 hover:w-full"></span>
</a>

            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;