import React from 'react';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiTailwindcss } from 'react-icons/si';

const skillsData = [
  { name: 'HTML5', icon: <FaHtml5 />, color: 'text-orange-500' },
  { name: 'CSS3', icon: <FaCss3Alt />, color: 'text-blue-500' },
  { name: 'JavaScript', icon: <FaJs />, color: 'text-yellow-400' },
  { name: 'React', icon: <FaReact />, color: 'text-blue-400' },
  { name: 'Tailwind CSS', icon: <SiTailwindcss />, color: 'text-teal-400' },
  { name: 'Git', icon: <FaGitAlt />, color: 'text-red-600' },
  { name: 'GitHub', icon: <FaGithub />, color: 'text-gray-400' },
];

const Skills = () => {
  return (
    <div className="container mx-auto px-6 py-16 text-center">
      <h2 className="text-4xl text-b-50 lg:text-5xl font-extrabold text-text-light mb-16" data-aos="fade-up">
        My Skills
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 md:gap-12 lg:gap-16 justify-items-center">
        {skillsData.map((skill, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-6 rounded-lg bg-navy-blue-medium shadow-xl hover:shadow-accent-blue/30 transition-all duration-300 transform hover:scale-105 group"
            data-aos="fade-up"
            data-aos-delay={`${index * 100}`}
          >
            <div
              className={`text-6xl mb-4 ${skill.color} group-hover:animate-pulse transition-colors duration-300`}
            >
              {skill.icon}
            </div>
            <p className="text-xl font-semibold text-text-light group-hover:text-accent-blue transition-colors duration-300">
              {skill.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;