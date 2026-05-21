import React from 'react';

const Skills = () => {
  const technicalSkills = [
    { name: "HTML5", level: "Advanced", icon: "🌐" },
    { name: "CSS3 / Tailwind", level: "Advanced", icon: "🎨" },
    { name: "JavaScript (ES6)", level: "Intermediate", icon: "⚡" },
    { name: "React.js", level: "Intermediate", icon: "⚛️" },
    { name: "Git / GitHub", level: "Intermediate", icon: "🐙" },
    { name: "Computer Science Basics", level: "Academic", icon: "💻" }
  ];

  return (
    <section id="skills" className="py-20 bg-[#0a0a0a] relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-12">
          <p className="text-sm uppercase tracking-widest text-purple-400 font-semibold mb-2">My Abilities</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">Skills.</h2>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-6">
          {technicalSkills.map((skill, index) => (
            <div 
              key={index} 
              className="p-6 bg-white/5 border border-white/10 rounded-xl flex items-center gap-4 hover:border-purple-500/40 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
            >
              <div className="text-3xl bg-white/5 p-3 rounded-lg group-hover:bg-purple-500/10 transition-colors duration-300">
                {skill.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold text-white group-hover:text-purple-400 transition-colors duration-300">
                  {skill.name}
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">
                  {skill.level}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;