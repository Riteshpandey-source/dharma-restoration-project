
import React from 'react';

const Mission = () => {
  const pathways = [
    {
      from: 'Confusion',
      steps: ['Stillness', 'Clarity', 'Purpose'],
      to: 'Dharma'
    },
    {
      from: 'Burnout',
      steps: ['Silence', 'Reflection', 'Redirection'],
      to: 'Service'
    },
    {
      from: 'Disconnection',
      steps: ['Inquiry', 'Wisdom', 'Belonging'],
      to: 'Impact'
    }
  ];

  const beliefs = [
    'Spirituality is not an escape, but an anchor',
    'Ancient truths are not outdated — they are underapplied',
    'Everyone — believer or skeptic — can benefit from deeper self-awareness',
    'Spirituality is for all, regardless of belief',
    'Ancient knowledge holds keys to modern suffering',
    'Transformation is possible in people and places'
  ];

  return (
    <section id="mission" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vision Statement */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Our Vision
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
            To rekindle the sacred within people, places, and purposes so that Dharma, 
            dignity, and clarity become living realities in our modern world.
          </p>
        </div>

        {/* Purpose Quote */}
        <div className="bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl p-8 md:p-12 mb-16 text-center">
          <blockquote className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
            "We do not build temples; we rebuild purpose and restore lives."
          </blockquote>
          <p className="text-lg text-gray-600">
            Our projects are designed as pathways from confusion to clarity, from crisis to dharma. 
            Every offering is a response to a deep modern need.
          </p>
        </div>

        {/* Transformation Pathways */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-12">
            Pathways to Transformation
          </h3>
          <div className="space-y-8">
            {pathways.map((pathway, index) => (
              <div key={index} className="flex items-center justify-center">
                <div className="flex items-center space-x-4 bg-white rounded-xl shadow-lg p-6 max-w-4xl w-full">
                  <div className="bg-red-100 text-red-700 px-4 py-2 rounded-full font-semibold min-w-fit">
                    {pathway.from}
                  </div>
                  
                  {pathway.steps.map((step, stepIndex) => (
                    <React.Fragment key={stepIndex}>
                      <div className="w-8 h-0.5 bg-gray-300"></div>
                      <div className="bg-orange-100 text-orange-700 px-3 py-2 rounded-full font-medium min-w-fit">
                        {step}
                      </div>
                    </React.Fragment>
                  ))}
                  
                  <div className="w-8 h-0.5 bg-gray-300"></div>
                  <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold min-w-fit">
                    {pathway.to}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Beliefs */}
        <div className="bg-gray-50 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl font-bold text-center text-gray-800 mb-8">
            What We Believe
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {beliefs.map((belief, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-orange-500 rounded-full mt-3 flex-shrink-0"></div>
                <p className="text-lg text-gray-700 leading-relaxed">{belief}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <p className="text-lg text-gray-700 italic">
              Spirituality is not just for the renunciant; it is a toolkit for the entrepreneur, 
              the student, the homemaker. Through ancient insights and modern tools, we empower clarity that lasts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
