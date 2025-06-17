
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Link } from 'react-router-dom';

const Programs = () => {
  const programs = [
    {
      name: 'Antaryatra',
      subtitle: 'Spiritual Well-being',
      description: 'A 10-week guided online journey of yogic self-inquiry. Peel back mental noise and reconnect with your true nature through weekly practices, contemplations, and teachings. Antaryatra is a return to your original clarity.',
      duration: '10 weeks',
      format: 'Online',
      color: 'from-purple-500 to-indigo-600',
      textColor: 'text-purple-700',
      details: [
        'Weekly guided meditation sessions',
        'Personal contemplation exercises', 
        'Ancient yogic teachings',
        'Group discussions and sharing',
        'Progress tracking and support'
      ]
    },
    {
      name: 'Burnout Recovery',
      subtitle: 'Mental Health',
      description: 'Meditation and breathwork program for urban professionals and caregivers. This initiative helps restore balance, nervous system health, and inner strength using simple but powerful yogic techniques.',
      duration: '6 weeks',
      format: 'Hybrid',
      color: 'from-blue-500 to-cyan-600',
      textColor: 'text-blue-700',
      details: [
        'Stress management techniques',
        'Breathing exercises for calm',
        'Work-life balance strategies',
        'Energy restoration practices',
        'Personalized recovery plan'
      ]
    },
    {
      name: 'Karma Map',
      subtitle: 'Purpose Discovery',
      description: 'A one-on-one consultation that blends Vedic wisdom and modern psychology. Designed for those at a crossroads, Karma Map helps you realign with your soul\'s trajectory and release limiting patterns.',
      duration: '3 sessions',
      format: 'One-on-One',
      color: 'from-green-500 to-emerald-600',
      textColor: 'text-green-700',
      details: [
        'Personal dharma assessment',
        'Life purpose exploration',
        'Limiting belief identification',
        'Action plan creation',
        'Follow-up support sessions'
      ]
    },
    {
      name: 'Vastu Setu',
      subtitle: 'Practical Consultancy',
      description: 'Sacred space consultation that brings peace and flow to real estate. Blending authentic Vastu Shastra with modern lifestyles, this offering helps realign homes and workspaces with harmony and health.',
      duration: 'Consultation',
      format: 'On-site/Virtual',
      color: 'from-amber-500 to-orange-600',
      textColor: 'text-amber-700',
      details: [
        'Complete space analysis',
        'Vastu compliance assessment',
        'Remedial solutions',
        'Energy flow optimization',
        'Implementation guidance'
      ]
    }
  ];

  const handleEnrollClick = (programName: string) => {
    alert(`Enrollment for ${programName} will open soon! We will notify you.`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Programs</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Our programs are not workshops — they're inner pathways, guided by timeless teachings 
            and shaped by today's realities.
          </p>
        </div>
      </section>

      {/* Programs Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {programs.map((program, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className={`h-32 bg-gradient-to-br ${program.color} p-6 text-white`}>
                  <h3 className="text-2xl font-bold">{program.name}</h3>
                  <p className="text-lg opacity-90">{program.subtitle}</p>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between mb-4">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                      {program.duration}
                    </span>
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-sm font-medium">
                      {program.format}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {program.description}
                  </p>
                  
                  <h4 className="font-semibold mb-3">What's Included:</h4>
                  <ul className="space-y-2 mb-6">
                    {program.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                        <span className="text-gray-700">{detail}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => handleEnrollClick(program.name)}
                      className={`${program.textColor} bg-gray-50 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors flex-1`}
                    >
                      Enroll Now
                    </button>
                    <button className={`${program.textColor} border border-current hover:bg-current hover:text-white px-6 py-3 rounded-lg font-medium transition-all`}>
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Programs;
