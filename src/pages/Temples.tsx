
import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Temples = () => {
  const temples = [
    {
      name: 'Kshetra 1',
      location: 'Sacred Site Location 1',
      status: 'Launching Soon',
      statusColor: 'bg-green-100 text-green-700',
      description: 'Historic temple restoration focusing on community involvement and spiritual revival. This ancient site holds deep cultural significance and requires careful restoration of both physical structure and spiritual energy.',
      history: 'Built in the 12th century, this temple has been a center of spiritual learning and community gathering for over 800 years.',
      restorationPlan: [
        'Structural assessment and foundation repair',
        'Traditional stone carving restoration',
        'Sacred geometry realignment',
        'Community consultation and involvement',
        'Spiritual consecration ceremony'
      ],
      timeline: 'Q2 2025 - Q4 2025'
    },
    {
      name: 'Kshetra 2',
      location: 'Sacred Site Location 2',
      status: 'Under Survey',
      statusColor: 'bg-yellow-100 text-yellow-700',
      description: 'Ancient pilgrimage site requiring comprehensive restoration and community integration. This site represents a unique blend of architectural styles and spiritual traditions.',
      history: 'Dating back to the 8th century, this pilgrimage site has witnessed countless spiritual journeys and needs urgent restoration.',
      restorationPlan: [
        'Archaeological survey and documentation',
        'Environmental impact assessment',
        'Local artisan training programs',
        'Cultural heritage preservation',
        'Sustainable tourism development'
      ],
      timeline: 'Q1 2026 - Q4 2026'
    }
  ];

  const roadmapItems = [
    { quarter: '2025 Q1', task: 'Survey & Community Consultation', status: 'current' },
    { quarter: '2025 Q2', task: 'Temple 1 Restoration Begins', status: 'upcoming' },
    { quarter: '2025 Q4', task: 'Temple 1 Consecration', status: 'upcoming' },
    { quarter: '2026 Q1', task: 'Temple 2 Project Initiation', status: 'future' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-amber-50">
      <Header />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Sacred Restoration</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto">
            Our temple work isn't just conservation — it's consecration. We restore both 
            physical structures and spiritual energy.
          </p>
        </div>
      </section>

      {/* Temple Projects */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">Current Projects</h2>
          
          <div className="space-y-12">
            {temples.map((temple, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden">
                <div className="md:grid md:grid-cols-2">
                  <div className="p-8">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-gray-800">{temple.name}</h3>
                      <span className={`${temple.statusColor} px-3 py-1 rounded-full text-sm font-medium`}>
                        {temple.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-4">{temple.location}</p>
                    <p className="text-gray-700 mb-6">{temple.description}</p>
                    
                    <h4 className="font-semibold mb-3">Historical Significance:</h4>
                    <p className="text-gray-600 mb-6">{temple.history}</p>
                    
                    <h4 className="font-semibold mb-3">Restoration Plan:</h4>
                    <ul className="space-y-2 mb-6">
                      {temple.restorationPlan.map((plan, idx) => (
                        <li key={idx} className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                          <span className="text-gray-700">{plan}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="bg-orange-50 p-4 rounded-lg">
                      <span className="font-semibold text-orange-700">Timeline: </span>
                      <span className="text-orange-600">{temple.timeline}</span>
                    </div>
                  </div>
                  
                  <div className="h-64 md:h-auto">
                    <img 
                      src="https://images.unsplash.com/photo-1582632656271-87d16f4e5e10?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                      alt={temple.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-16">2025-2026 Roadmap</h2>
          
          <div className="space-y-8">
            {roadmapItems.map((item, index) => (
              <div key={index} className="flex items-center space-x-6">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center font-bold text-white ${
                  item.status === 'current' ? 'bg-orange-500' : 
                  item.status === 'upcoming' ? 'bg-amber-500' : 'bg-gray-400'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1 bg-white p-6 rounded-lg shadow">
                  <h3 className="text-xl font-semibold text-gray-800">{item.quarter}</h3>
                  <p className="text-gray-600">{item.task}</p>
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

export default Temples;
