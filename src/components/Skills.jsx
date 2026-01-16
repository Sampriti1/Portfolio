const skills = {
  Frontend: ["React.js", "JavaScript", "HTML5", "CSS3"],
  Backend: ["Node.js", "Express.js", "REST APIs"],
  Database: ["MongoDB", "MySQL"],
  Languages: ["Java", "Python", "JavaScript", "SQL"],
  Tools: ["Git", "GitHub", "VS Code", "Postman"],
};

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 max-w-5xl mx-auto text-center">
      <h2 className="text-4xl font-bold mb-12 text-white">
        Skills <span className="text-accent"> & Tools</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
        {Object.entries(skills).map(([category, list]) => (
          <div key={category}>
            <h3 className="text-xl font-semibold text-accent mb-4">{category}</h3>
            <div className="flex flex-wrap gap-3">
              {list.map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-full text-gray-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
