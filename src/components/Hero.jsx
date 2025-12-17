import React from 'react';
const profileImage = '/profile.jpeg'; 


const Hero = () => {
  return (
    <div className="container mx-auto px-6 flex flex-col items-center justify-center min-h-screen">
    
      <div className="flex-1 text-center md:text-left mt-16 md:mt-0">
        <h1 className='text-4xl text-b-50 mt-36 font-extrabold lg:text-5xl lg:font-bold font-sans mb-4'>Developer + Designer</h1>
        <p
          className="text-xl lg:text-wrap lg:text-2xl text-b-50 mb-4 mt-4"
          data-aos="fade-up"
          data-aos-delay="200"
          data-aos-duration="1000"
        >
          I’m a Full Stack Developer focused on designing and developing modern web solutions that support business growth.
        </p>
        <div data-aos="fade-up" data-aos-delay="600" data-aos-duration="1000">
          <a
            href="#projects"
            className="inline-block px-8 py-3 bg-gray-50 text-navy-blue-dark text-xl font-bold rounded-lg shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300"
          >
            View My Projects
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;