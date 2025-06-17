
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProgramsPreview = () => {
  const navigate = useNavigate();
  
  const programs = [
    {
      name: 'Antaryatra',
      subtitle: 'Spiritual Well-being',
      description: 'A 10-week guided online journey of yogic self-inquiry. Peel back mental noise and reconnect with your true nature.',
      color: 'from-purple-500 to-indigo-600',
      textColor: 'text-purple-700'
    },
    {
      name: 'Burnout Recovery',
      subtitle: 'Mental Health',
      description: 'Meditation and breathwork program for urban professionals and caregivers using powerful yogic techniques.',
      color: 'from-blue-500 to-cyan-600',
      textColor: 'text-blue-700'
    },
    {
      name: 'Karma Map',
      subtitle: 'Purpose Discovery',
      description: 'One-on-one consultation blending Vedic wisdom and modern psychology for those at a crossroads.',
      color: 'from-green-500 to-emerald-600',
      textColor: 'text-green-700'
    },
    {
      name: 'Vastu Setu',
      subtitle: 'Practical Consultancy',
      description: 'Sacred space consultation bringing peace and flow to real estate through authentic Vastu Shastra.',
      color: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-700'
    }
  ];

  const handleBrochureClick = (programName: string) => {
    console.log(`Opening brochure for ${programName}`);
    alert(`Brochure for ${programName} will be available soon!`);
  };

  const handleInterestClick = (programName: string) => {
    console.log(`Expressing interest in ${programName}`);
    alert(`Thank you for your interest in ${programName}! We will contact you soon.`);
  };

  return (
    <section id="programs" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Programs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our programs are not workshops — they're inner pathways, guided by timeless teachings 
            and shaped by today's realities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform transition-all duration-300 group-hover:scale-105 group-hover:shadow-2xl">
                <div className={`h-32 bg-gradient-to-br ${program.color} relative`}>
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h3 className="text-xl font-bold">{program.name}</h3>
                    <p className="text-sm opacity-90">{program.subtitle}</p>
                  </div>
                </div>
                
                <div className="p-6">
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <div className="flex space-x-3">
                    <button 
                      onClick={() => handleBrochureClick(program.name)}
                      className={`${program.textColor} bg-gray-50 hover:bg-gray-100 px-4 py-2 rounded-lg text-sm font-medium transition-colors`}
                    >
                      Brochure
                    </button>
                    <button 
                      onClick={() => handleInterestClick(program.name)}
                      className={`${program.textColor} border border-current hover:bg-current hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all`}
                    >
                      Express Interest
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={() => navigate('/programs')}
            className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Explore All Programs
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProgramsPreview;
