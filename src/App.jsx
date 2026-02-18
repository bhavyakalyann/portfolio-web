import React from "react";

export default function App() {
  return (
    <div className="bg-[#FAF9F6] text-slate-800 font-sans selection:bg-rose-100 selection:text-rose-900">

      {/* NAVBAR */}
      <header className="fixed w-full bg-white/70 backdrop-blur-md border-b border-rose-100 z-50">
        <div className="max-w-6xl mx-auto px-8 py-5 flex justify-between items-center">
          <h1 className="text-2xl font-serif font-bold tracking-tight text-slate-900">
            Bhavya<span className="text-rose-500">.</span>
          </h1>
          <nav className="space-x-8 text-sm font-medium hidden md:flex text-slate-500">
            <a href="#about" className="hover:text-rose-600 transition-colors">About</a>
            <a href="#education" className="hover:text-rose-600 transition-colors">Education</a>
            <a href="#skills" className="hover:text-rose-600 transition-colors">Skills</a>
            <a href="#projects" className="hover:text-rose-600 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-rose-600 transition-colors text-rose-600 font-semibold">Let's Talk</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-3xl text-center">
          <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest uppercase bg-rose-100 text-rose-700 rounded-full">
            Available for Internships 2026
          </span>
          <h2 className="text-5xl md:text-7xl font-serif font-medium leading-tight text-slate-900 mb-8">
            Crafting digital <br />
            <span className="italic text-rose-500 font-serif">experiences</span> with heart.
          </h2>
          <p className="text-lg md:text-xl text-slate-500 mb-10 leading-relaxed font-light">
            I’m a Computer Science student and Full Stack Developer dedicated to 
            building clean, intuitive applications that solve real-world problems.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#projects"
              className="bg-slate-900 text-white px-8 py-4 rounded-full font-medium hover:bg-rose-600 transition-all shadow-lg shadow-rose-200/50"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="bg-white border border-rose-200 text-slate-700 px-8 py-4 rounded-full font-medium hover:bg-rose-50 transition-all"
            >
              Get In Touch
            </a>
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="py-24 bg-white px-6">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-4 mb-12">
            <h3 className="text-3xl font-serif font-bold">Education</h3>
            <div className="h-[1px] flex-1 bg-rose-100"></div>
          </div>
          <div className="relative border-l-2 border-rose-100 pl-8 ml-4">
            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-rose-400"></div>
            <h4 className="text-2xl font-serif font-semibold text-slate-900">
              Bachelor of Technology
            </h4>
            <p className="text-rose-600 font-medium mt-1">
              Computer Science • College of Engineering, Cherthala (2023 – Present)
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-slate-500">
              <span className="flex items-center gap-2">✦ Data Structures</span>
              <span className="flex items-center gap-2">✦ DBMS</span>
              <span className="flex items-center gap-2">✦ Web Technologies</span>
              <span className="flex items-center gap-2">✦ Operating Systems</span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 px-6 bg-[#FAF9F6]">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-3xl font-serif font-bold mb-16 text-center">My Creative Stack</h3>
          <div className="grid md:grid-cols-3 gap-12">
            
            <div className="group">
              <h4 className="text-rose-600 font-bold uppercase tracking-widest text-xs mb-6">Frontend</h4>
              <ul className="space-y-4 text-slate-700 font-serif text-lg">
                <li className="group-hover:translate-x-2 transition-transform cursor-default">React & Next.js</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">JavaScript (ES6+)</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">Tailwind CSS</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">Modern UI/UX</li>
              </ul>
            </div>

            <div className="group border-y md:border-y-0 md:border-x border-rose-100 py-10 md:py-0 md:px-12">
              <h4 className="text-rose-600 font-bold uppercase tracking-widest text-xs mb-6">Backend</h4>
              <ul className="space-y-4 text-slate-700 font-serif text-lg">
                <li className="group-hover:translate-x-2 transition-transform cursor-default">Node.js</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">Express.js</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">RESTful APIs</li>
              </ul>
            </div>

            <div className="group">
              <h4 className="text-rose-600 font-bold uppercase tracking-widest text-xs mb-6">Tools</h4>
              <ul className="space-y-4 text-slate-700 font-serif text-lg">
                <li className="group-hover:translate-x-2 transition-transform cursor-default">MongoDB & MySQL</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">Git & GitHub</li>
                <li className="group-hover:translate-x-2 transition-transform cursor-default">Postman</li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-serif font-bold text-center mb-16">Selected Projects</h3>
          <div className="grid md:grid-cols-3 gap-10">

            {[
              { title: "Full Stack Web App", desc: "A robust MERN application featuring secure authentication and seamless CRUD operations." },
              { title: "Minimal Portfolio", desc: "A high-performance portfolio focused on accessibility and modern aesthetics." },
              { title: "React Dashboard", desc: "An intuitive data visualization tool built with reusable components." }
            ].map((project, i) => (
              <div key={i} className="group bg-[#FAF9F6] p-8 rounded-3xl border border-rose-50 hover:shadow-xl hover:shadow-rose-100/50 transition-all duration-300">
                <div className="w-12 h-12 bg-white rounded-2xl mb-6 flex items-center justify-center text-rose-500 shadow-sm">
                  {i + 1}
                </div>
                <h4 className="text-xl font-serif font-bold mb-3 text-slate-900">{project.title}</h4>
                <p className="text-slate-500 leading-relaxed text-sm mb-6">
                  {project.desc}
                </p>
                <button className="text-rose-600 font-semibold text-xs uppercase tracking-widest group-hover:underline">
                  View Project
                </button>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-32 px-6 text-center bg-rose-50">
        <div className="max-w-2xl mx-auto">
          <h3 className="text-4xl font-serif font-medium mb-6">Let’s build something <br/> beautiful together.</h3>
          <p className="text-slate-500 mb-10">
            Currently looking for new opportunities. Whether you have a question or just want to say hi, my inbox is always open.
          </p>
          <a href="mailto:yourmail@example.com" className="text-2xl font-serif text-rose-600 border-b-2 border-rose-200 hover:border-rose-600 transition-all pb-2">
            bhavyakalyan2005@gmail.com
          </a>
          <div className="mt-12 flex justify-center space-x-8 text-sm font-medium text-slate-400">
            <a href="https://www.linkedin.com/in/bhavya-kalyan-91769128b/" className="hover:text-rose-600 transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-rose-600 transition-colors">GitHub</a>
            <a href="#" className="hover:text-rose-600 transition-colors">Twitter</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 text-center text-slate-400 text-xs tracking-widest uppercase bg-white">
        © {new Date().getFullYear()} Bhavya Kalyan — Designed with care
      </footer>

    </div>
  );
}