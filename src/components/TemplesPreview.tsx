
import React from 'react';

const TemplesPreview = () => {
  const handleLearnMoreClick = () => {
    console.log('Learning more about temple work');
    alert('Temple work details page will be available soon!');
  };

  return (
    <section id="temples" className="py-20 bg-gradient-to-b from-orange-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Sacred Restoration
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our temple work isn't just conservation — it's consecration. We restore both 
            physical structures and spiritual energy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Current Projects</h3>
            
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold text-gray-800">Kshetra 1</h4>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    Launching Soon
                  </span>
                </div>
                <p className="text-gray-600">
                  Historic temple restoration focusing on community involvement and spiritual revival.
                </p>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold text-gray-800">Kshetra 2</h4>
                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
                    Under Survey
                  </span>
                </div>
                <p className="text-gray-600">
                  Ancient pilgrimage site requiring comprehensive restoration and community integration.
                </p>
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-800 mb-4">2025 Roadmap</h4>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700">Q1: Survey & Community Consultation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-gray-700">Q2: Temple 1 Restoration Begins</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-orange-300 rounded-full"></div>
                  <span className="text-gray-700">Q4: Temple 1 Consecration</span>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1582632656271-87d16f4e5e10?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Ancient temple architecture" 
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent rounded-2xl"></div>
          </div>
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={handleLearnMoreClick}
            className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            Learn About Our Temple Work
          </button>
        </div>
      </div>
    </section>
  );
};

export default TemplesPreview;
