import React from 'react';

const Projects = () => {
  const projectList = [
    {
      title: "Smart Waste Management App",
      description: "An AI-powered application designed for smart cities and municipalities to track, optimize, and manage urban waste collection pathways efficiently.",
      tags: ["React", "Tailwind", "AI-Integration"],
      image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=600&q=80",
      link: "#"
    },
    {
      title: "Cloud Resource Allocator",
      description: "A specialized system designed to model resource management, optimizing allocation patterns inside an active cloud computing infrastructure environment.",
      tags: ["JavaScript", "Cloud-Concepts", "Algorithms"],
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
      link: "#"
    },
    {
      title: "3D Interactive Portfolio Space",
      description: "Our current collaborative group project built as a team. A modern developer hub showcasing immersive responsive features.",
      tags: ["React", "Three.js", "Tailwind CSS"],
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
      link: "#"
    },
  ];

  return (
    <section id="projects" className="py-20 bg-[#0c0c0c] relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center md:text-left mb-12">
          <p className="text-sm uppercase tracking-widest text-purple-400 font-semibold mb-2">My Case Studies</p>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white">Projects.</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, index) => (
            <div 
              key={index}
              className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all flex flex-col group"
            >
              {/* Actual Graphical Project Image */}
              <div className="w-full h-48 overflow-hidden relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Project Details Content */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-purple-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech Tags */}
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, tagIdx) => (
                      <span 
                        key={tagIdx}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;