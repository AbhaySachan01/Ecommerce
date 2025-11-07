import React from 'react';
import { FaGithub, FaTwitter, FaLinkedin } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-16">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col items-center text-center">
          <h2 className="text-2xl font-bold">E-Commerce</h2>
          <p className="mt-2 text-gray-400">
            Your one-stop shop for everything you need.
          </p>
          <div className="flex space-x-6 mt-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaGithub size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaTwitter size={24} /></a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaLinkedin size={24} /></a>
          </div>
        </div>
        <hr className="my-6 border-gray-700" />
        <div className="text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} E-Commerce. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;