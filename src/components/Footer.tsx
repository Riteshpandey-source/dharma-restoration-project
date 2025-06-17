
import React from 'react';

const Footer = () => {
  const coreValues = ['Dharma', 'Dignity', 'Service', 'Sustainability', 'Synchronicity'];
  
  const socialLinks = [
    { name: 'Instagram', href: '#', icon: '📷' },
    { name: 'YouTube', href: '#', icon: '📺' },
    { name: 'LinkedIn', href: '#', icon: '💼' },
    { name: 'WhatsApp', href: '#', icon: '💬' },
    { name: 'Newsletter', href: '#', icon: '📧' }
  ];

  const handleSahyogiClick = () => {
    console.log('Becoming a Sahyogi');
    const element = document.getElementById('get-involved');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSocialClick = (socialName: string) => {
    console.log(`Opening ${socialName}`);
    alert(`${socialName} link will be available soon!`);
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Core Values */}
        <div className="text-center mb-12">
          <h3 className="text-2xl font-bold mb-6">Core Values</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {coreValues.map((value, index) => (
              <span 
                key={index}
                className="bg-orange-600 text-white px-4 py-2 rounded-full font-semibold"
              >
                {value}
              </span>
            ))}
          </div>
        </div>

        {/* Quote */}
        <div className="text-center mb-12">
          <blockquote className="text-xl md:text-2xl font-light italic text-gray-300 max-w-3xl mx-auto">
            "Our programs are bridges... reconnecting modern needs with eternal wisdom."
          </blockquote>
        </div>

        {/* CTA */}
        <div className="text-center mb-12">
          <button 
            onClick={handleSahyogiClick}
            className="bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Choose Your Contribution → Become a Sahyogi
          </button>
        </div>

        {/* Contact & Social */}
        <div className="grid md:grid-cols-2 gap-8 border-t border-gray-700 pt-8">
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-2 text-gray-300">
              <p>Email: social.adiyogifoundation@gmail.com</p>
              <p>Phone: +91 XXXXXXXXXX</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => handleSocialClick(link.name)}
                  className="w-12 h-12 bg-gray-700 hover:bg-orange-600 rounded-full flex items-center justify-center text-xl transition-colors duration-300"
                  title={link.name}
                >
                  {link.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Adiyogi Foundation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
