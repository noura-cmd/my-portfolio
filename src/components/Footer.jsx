import React from 'react';
import { FaGithub, FaEnvelope, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer id="contact" className="bg-navy-blue-darkest py-10 text-center">
      <div className="container mx-auto px-6">
        <h3 className="text-3xl font-bold text-text-light mb-6 text-b-50" data-aos="fade-up">Get In Touch</h3>
        <p className="text-lg text-b-50 mb-8" data-aos="fade-up" data-aos-delay="200">
          I am always open to new opportunities and collaborations. Feel free to reach out!
        </p>

        <div className="flex justify-center space-x-6 mb-8" data-aos="fade-up" data-aos-delay="400">
          <a
            href="https://github.com/noura-cmd"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-b-100 text-4xl transform hover:scale-110 opacity-75 hover:opacity-100 transition-all duration-500 ease-in-out"
            title="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=noura.mhm2@gmail.com"
            className=" hover:text-b-100 text-4xl transform hover:scale-110 opacity-75 hover:opacity-100 transition-all duration-500 ease-in-out"
            title="Email"
          >
            <FaEnvelope />
          </a>

        <a
          href="https://wa.me/0637178673"
          target="_blank"
          rel="noopener noreferrer"
          className=" hover:text-b-100 text-4xl transform hover:scale-110 opacity-75 hover:opacity-100 transition-all duration-500 ease-in-out"
          title="WhatsApp"
        >
          <FaWhatsapp />
        </a>

        </div>

        <p className="text-sm text-b-50">
          &copy; {new Date().getFullYear()} Noura. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;