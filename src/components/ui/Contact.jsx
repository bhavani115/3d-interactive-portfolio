import React, { useState } from 'react';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-20 bg-[#0a0a0a] relative z-10 w-full">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* Left Side: Professional Input Message Form */}
        <div className="bg-white/5 p-8 border border-white/10 rounded-2xl backdrop-blur-sm">
          <p className="text-sm uppercase tracking-widest text-purple-400 font-semibold mb-2">Get In Touch</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-8">Contact.</h2>

          <form className="flex flex-col gap-6">
            <label className="flex flex-col gap-2">
              <span className="text-white text-sm font-medium">Your Name</span>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="What's your name?"
                className="bg-white/5 py-4 px-6 placeholder:text-gray-600 text-white rounded-xl outline-none border border-white/10 font-medium focus:border-purple-500/50 transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-white text-sm font-medium">Your Email</span>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="What's your email?"
                className="bg-white/5 py-4 px-6 placeholder:text-gray-600 text-white rounded-xl outline-none border border-white/10 font-medium focus:border-purple-500/50 transition-colors"
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-white text-sm font-medium">Your Message</span>
              <textarea
                rows="4"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="What do you want to say?"
                className="bg-white/5 py-4 px-6 placeholder:text-gray-600 text-white rounded-xl outline-none border border-white/10 font-medium resize-none focus:border-purple-500/50 transition-colors"
              />
            </label>

            <button
              type="submit"
              onClick={(e) => e.preventDefault()}
              className="bg-gradient-to-r from-purple-500 to-pink-500 py-3 px-8 outline-none w-fit text-white font-bold rounded-xl shadow-md shadow-purple-500/10 hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side: Reserved Empty Space for Bhavani's Interactive 3D Scene */}
        <div className="w-full h-[350px] md:h-[550px] flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm relative">
          <div className="text-center p-6">
            <p className="text-gray-500 text-xs tracking-widest uppercase mb-2">3D Scene Canvas Placeholder</p>
            <p className="text-sm text-gray-400 italic">[ Bhavani's Interactive 3D Model Scene Embedded Here ]</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;