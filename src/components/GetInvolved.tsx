
import React from 'react';

const GetInvolved = () => {
  const sevaWays = [
    {
      title: 'Education',
      description: 'Teach, mentor, or design learning tools',
      icon: '📚',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      title: 'Research',
      description: 'Help us document, survey, and study',
      icon: '🔍',
      color: 'from-green-500 to-emerald-600'
    },
    {
      title: 'Field Work',
      description: 'Join our hands-on projects',
      icon: '🤝',
      color: 'from-orange-500 to-red-600'
    },
    {
      title: 'Creative Contribution',
      description: 'Photography, writing, design',
      icon: '🎨',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const handleJoinClick = (wayTitle: string) => {
    console.log(`Joining ${wayTitle}`);
    alert(`Thank you for your interest in ${wayTitle}! We will contact you soon.`);
  };

  const handleWhatsAppClick = () => {
    console.log('Joining WhatsApp community');
    alert('WhatsApp community link will be shared soon!');
  };

  const handleApplicationClick = () => {
    console.log('Filling application form');
    alert('Application form will be available soon!');
  };

  return (
    <section id="get-involved" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Build With Us
          </h2>
          <p className="text-2xl text-gray-300 mb-4">
            We're not hiring — we're inviting.
          </p>
          <p className="text-xl text-gray-400">
            Choose your way of seva:
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {sevaWays.map((way, index) => (
            <div key={index} className="group">
              <div className="bg-gray-700 rounded-2xl p-8 text-center transition-all duration-300 group-hover:bg-gray-600 group-hover:scale-105">
                <div className={`w-16 h-16 bg-gradient-to-br ${way.color} rounded-full flex items-center justify-center text-2xl mx-auto mb-4`}>
                  {way.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{way.title}</h3>
                <p className="text-gray-300 mb-6">{way.description}</p>
                <button 
                  onClick={() => handleJoinClick(way.title)}
                  className="bg-white text-gray-800 hover:bg-gray-100 px-6 py-2 rounded-full font-semibold transition-colors"
                >
                  Join Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-3xl font-bold mb-4">Become a Sahyogi</h3>
          <p className="text-xl mb-8 opacity-90">
            Join our WhatsApp community and co-create the future
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={handleWhatsAppClick}
              className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Join WhatsApp Community
            </button>
            <button 
              onClick={handleApplicationClick}
              className="border-2 border-white text-white hover:bg-white hover:text-orange-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Fill Application Form
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetInvolved;
