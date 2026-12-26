
import { useState } from "react";

function Port() {
  const [menu, setMenu] = useState(false);

  const skills = [
    "HTML", "CSS", "JavaScript",
    "React", "Tailwind CSS", "Python",
    "Git & GitHub", "MySQL","Git & Sdlc"
  ];

  const projects = [
    {
      name: "YouTube Clone",
      description: "A YouTube-inspired website built using React and Tailwind CSS.",
      tech: "React • Tailwind CSS"
    },
    {
      name: "Student Management",
      description: "A CRUD application to manage student records.",
      tech: "React • API"
    },
    {
      name: "E-Commerce Website",
      description: "A shopping website with product cards and navigation.",
      tech: "HTML • CSS • JavaScript"
    }
  ];

  return (
    <div className="min-h-screen bg-[#080b18] text-white">

     
      <nav className="fixed top-0 left-0 w-full z-50 bg-[#080b18]/90 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-5">

          <h1 className="text-2xl font-bold text-red-500">
            AVDESH KUMAR  <span className="text-white"> 😊 </span>
          </h1>

          <button
            className="md:hidden text-2xl"
            onClick={() => setMenu(!menu)}
          >
            ☰
          </button>

          <div className={`${menu ? "flex" : "hidden"} md:flex flex-col md:flex-row gap-6 absolute md:static top-16 left-0 w-full md:w-auto bg-[#080b18] md:bg-transparent p-6 md:p-0`}>
            {["Home", "About", "Skills", "Projects", "Contact"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMenu(false)}
                className="hover:text-red-500 transition duration-300"
              >
                {item}
              </a>
            ))}
          </div>

        </div>
      </nav>

      
      <section
        id="home"
        className="min-h-screen flex flex-col-reverse md:flex-row justify-center items-center gap-12 px-6 pt-28 max-w-7xl mx-auto"
      >

        <div className="flex-1 slide-left">
          <p className="text-red-500 text-lg mb-4">
            Hello, Welcome to my portfolio!
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Hi, I'm <span className="text-red-500">Avdhesh Kumar</span>
          </h1>

          <h2 className="text-2xl md:text-3xl mt-5 text-gray-300">
            Full Stack Developer
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl leading-7">
            I am a passionate developer learning web development.
            I enjoy creating modern websites and building real-world projects.
          </p>

          <div className="flex gap-4 mt-8 flex-wrap">
            <a
              href="#projects"
              className="bg-red-600 px-7 py-3 rounded-full hover:bg-red-700 hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="border border-red-500 px-7 py-3 rounded-full hover:bg-red-600 transition"
            >
              Contact Me
            </a>
          </div>

          <div className="flex gap-6 mt-8 text-gray-400">
            <a href="https://github.com/Rockyroy647" target="_blank" rel="noreferrer" className="hover:text-red-500">
              GitHub ↗
            </a>
            <a href="https://www.instagram.com/rocky_._roy?dmpr=MWhhd2x6c2Y1eGxqcg==" className="hover:text-red-500">
              Instagram ↗
            </a>

          </div>
        </div>

        
        <div className="flex-1 flex justify-center slide-right">
          <div className="profile-glow rounded-full p-2">
            <img
              src="/single.1.jpeg"
              alt="Avdhesh Kumar"
              className="w-64 h-64 md:w-80 md:h-40 rounded-full object-cover border-4 border-red-500"
            />
          </div>
        </div>

      </section>

      
      <section id="about" className="py-24 px-6 max-w-6xl mx-auto reveal">
        <h1 className="section-title">
          About <span>Me</span>
        </h1>

        <p className="text-gray-400 text-center max-w-3xl mx-auto leading-8 mt-8">
          My name is Avdhesh Kumar. I am learning Full Stack Development.
          I have knowledge of HTML, CSS, JavaScript, React, Python and MySQL.
          My goal is to become a skilled developer and build useful applications.
        </p>
      </section>

      
      <section id="skills" className="py-24 px-6 bg-[#0d1223]">
        <div className="max-w-6xl mx-auto">
          <h1 className="section-title">
            My <span>Skills</span>
          </h1>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
            {skills.map((skill, index) => (
              <div
                key={skill}
                className="skill-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

    
      <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
        <h1 className="section-title">
          My <span>Projects</span>
        </h1>

        <div className="grid md:grid-cols-3 gap-8 mt-12">
          {projects.map((project) => (
            <div key={project.name} className="project-card">
              <div className="text-4xl mb-5">💻</div>

              <h2 className="text-2xl font-bold">
                {project.name}
              </h2>

              <p className="text-gray-400 mt-4 leading-7">
                {project.description}
              </p>

              <p className="text-red-400 mt-5 text-sm">
                {project.tech}
              </p>
            </div>
          ))}
        </div>
      </section>

     
      <section id="contact" className="py-24 px-6 bg-[#0d1223]">
        <div className="max-w-2xl mx-auto">
          <h1 className="section-title">
            Contact <span>Me</span>
          </h1>

          <form
            className="flex flex-col gap-5 mt-12"
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you for contacting me!");
            }}
          >
            <input
              type="text"
              placeholder="Your Name"
              required
              className="contact-input"
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              className="contact-input"
            />

            <textarea
              placeholder="Your Message"
              rows="5"
              required
              className="contact-input"
            />

            <button className="bg-red-600 p-4 rounded-lg font-bold hover:bg-red-700 transition hover:scale-105">
              Send Message
            </button>
          </form>
        </div>
      </section>

      
      <footer className="text-center p-7 text-gray-500">
         Avdhesh Kumar. All Rights Reserved.
      </footer>

    </div>
  );
}

export default Port;
