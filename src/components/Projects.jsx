import React from 'react';
import { FaGithub } from 'react-icons/fa'; 

const projectsData = [
  {
    id: 1,
    title: 'AI Chat',
    description: 'AI Chat is a web platform that allows users to communicate with an AI in real time. it enables users to ask questions, receive instant responses, and explore different topics through a clean and intuitive interface.',
    image: '/ai-image.png',
    githubLink: 'https://github.com/noura-cmd/AI-chat',
    technologies: ['MongoDB', 'Node.js', 'Express'],
  },
  {
    id: 2,
    title: 'AI Story Generator for Kids',
    description: 'AI Story Generator for Kids is an interactive web platform that creates personalized stories using AI. Built with React and Tailwind, it offers a colorful, engaging, and fully responsive experience for children.',
    image: 'AI-kids.png',
    githubLink: 'https://github.com/noura-cmd/kids-stories-AI',
    technologies: ['React', 'Node.js', 'Express'],
  },
  {
    id: 3,
    title: 'Interactive Book Review Platform',
    description: 'A web platform for rating and reviewing books. Users can explore books, read reviews, and share their opinions through a modern and engaging interface using React and Framer Motion.',
    image: '/bookRate.png',
    githubLink: 'https://github.com/noura-cmd/bookRate',
    technologies: ['Node.js', 'Express', 'tailwind'],
  },
]; 

const Projects = () => {
  return (
    <div className="container mx-auto px-6 py-16">
      <h2 className="text-4xl text-b-50 lg:text-6xl font-extrabold text-center mb-16 text-text-light" data-aos="fade-up">
        My Projects
      </h2>

      <div className="space-y-24">
        {projectsData.map((project, index) => (
          <div
            key={project.id}
            
            className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-10 md:gap-16 lg:gap-24`}
            data-aos="fade-up"
            data-aos-delay={`${index * 200}`}
          >
            <div className="w-full md:w-1/2 relative group rounded-lg overflow-hidden shadow-2xl transition-transform duration-300 hover:scale-[1.02]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover grayscale transition-all duration-700 ease-in-out group-hover:grayscale-0 group-active:grayscale-0"
              />
              <div className="absolute inset-0 bg-navy-blue-dark/50 group-hover:bg-transparent group-active:bg-transparent transition-colors duration-700 ease-in-out"></div>
            </div>

            {/* Description Component */}
            <div className="w-full md:w-1/2 flex flex-col items-center md:items-start">
              <h3 className="text-4xl text-b-50 lg:text-5xl font-bold mb-4 text-accent-blue leading-tight text-center md:text-left">
                {project.title}
              </h3>
              <p className="text-xl lg:text-2xl font-sans text-b-50
              leading-relaxed
              text-center md:text-left
              max-w-[30ch]
              sm:max-w-[36ch]
              md:max-w-md">
                {project.description}
              </p>
              <div className='flex gap-6'>
               <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 hover:bg-gray-50  hover:scale-105 rounded-full shadow-lg transition-all duration-300"
               >
                <span className='text-sm sm:text-base text-b-50'>View</span>
                <FaGithub className="w-4 sm:w-6 h-4 sm:h-6 ml-2" /> 
               </a>
              {/* Technologies */}
               <div className="mt-2 text-sm text-text-slate flex gap-1">
                {project.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="flex items-center justify-center px-2 border border-black text-b-50 text-sm text-center lg:text-lg rounded-full h-7 hover:bg-b-100 shadow-xl transition-all duration-300"
                >
                  {tech}
                </span>
               ))}             
               </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;