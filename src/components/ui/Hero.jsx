import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="relative w-full h-screen mx-auto bg-[#0a0a0a] flex items-center overflow-hidden">
      {/* Background Subtle Glow Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8 items-center w-full relative z-10">
        
        {/* Left Side: Main Introduction Text */}
        <div className="flex flex-col justify-center space-y-6">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-purple-500 animate-pulse" />
            <p className="text-sm font-semibold tracking-wider text-purple-400 uppercase">
              Welcome to my space
            </p>
          </div>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
            Hi, I'm <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Sania Sultana</span>
          </h1>

          <p className="text-gray-400 text-base md:text-lg max-w-md leading-relaxed">
            I am a Computer Science student specializing in building responsive, modern user interfaces and front-end web experiences.
          </p>

          <div className="flex items-center gap-4 pt-2">
            <a 
              href="#projects" 
              className="px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium text-sm rounded-full hover:opacity-90 transition-all duration-300 shadow-lg shadow-purple-500/20"
            >
              View My Work
            </a>
            <a 
              href="#contact" 
              className="px-6 py-3 bg-white/5 border border-white/10 text-white font-medium text-sm rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side: Reserved Empty Space for Bhavani's 3D Model Scene */}
        <div className="w-full h-[350px] md:h-[450px] flex items-center justify-center relative bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
          <div className="text-center p-6">
            <p className="text-gray-500 text-xs tracking-widest uppercase mb-2">Workspace Canvas Placeholder</p>
            <p className="text-sm text-gray-400 italic">[ Bhavani's 3D Interactive Model Embed Scene Goes Here ]</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;