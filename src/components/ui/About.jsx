import React from 'react';

const About = () => {
  const coreCards = [
    { title: "Frontend Developer", icon: "💻", desc: "Crafting beautiful, pixel-perfect, and fully responsive web layouts." },
    { title: "CS Student", icon: "🎓", desc: "Studying core engineering principles, structures, and algorithms." },
    { title: "UI Team Contributor", icon: "🎨", desc: "Collaborating seamlessly with team leads to design fluid structures." }
  ];

  return (
    <section id="about" className="py-20 bg-[#0c0c0c] relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-12">
          <p className="text-sm uppercase tracking-widest text-purple-400 font-semibold mb-2">Introduction</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">Overview.</h2>
        </div>

        {/* About Narrative Text */}
        <p className="text-gray-400 text-base md:text-lg max-w-3xl leading-relaxed mb-16">
          I'm a passionate Computer Science and Technology student focused on building modern user interfaces. I love turning complex logic into interactive, user-friendly UI layouts using tools like React and Tailwind CSS. Let's build something exceptional!
        </p>

        {/* Feature Cards Grid (Like the Tutorial Hover Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {coreCards.map((card, index) => (
            <div 
              key={index} 
              className="p-8 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm hover:border-purple-500/50 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors duration-300">
                {card.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {card.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default About;