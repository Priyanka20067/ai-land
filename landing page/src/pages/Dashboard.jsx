import React from 'react';

const AI_TYPES = [
  { 
    key: 'hackathon', 
    name: 'Hackathon AI', 
    color: 'from-blue-500 to-indigo-600',
    image: '/images/hackathon.png', // Replace with your actual image path
    description: 'Specialized planning prompts for hackathons'
  },
  { 
    key: 'wedding', 
    name: 'Wedding AI', 
    color: 'from-pink-500 to-rose-600',
    image: '/images/wedding.png', // Replace with your actual image path
    description: 'Specialized planning prompts for weddings'
  },
  { 
    key: 'birthday', 
    name: 'Birthday AI', 
    color: 'from-yellow-400 to-orange-500',
    image: '/images/birthday.png', // Replace with your actual image path
    description: 'Specialized planning prompts for birthdays'
  },
  { 
    key: 'corporate', 
    name: 'Corporate AI', 
    color: 'from-gray-500 to-blue-700',
    image: '/images/corporate.png', // Replace with your actual image path
    description: 'Specialized planning prompts for corporate events'
  },
  { 
    key: 'concert', 
    name: 'Concert AI', 
    color: 'from-purple-500 to-fuchsia-600',
    image: '/images/concert.png', // Replace with your actual image path
    description: 'Specialized planning prompts for concerts'
  },
  { 
    key: 'festival', 
    name: 'Fest AI', 
    color: 'from-green-500 to-teal-600',
    image: '/images/festival.png', // Replace with your actual image path
    description: 'Specialized planning prompts for festivals'
  },
  { 
    key: 'sports', 
    name: 'Sports AI', 
    color: 'from-red-500 to-orange-600',
    image: '/images/sports.png', // Replace with your actual image path
    description: 'Specialized planning prompts for sports events'
  },
];

export default function Dashboard() {
  const handleCardClick = (aiType) => {
    // Since we don't have react-router-dom, we'll use a simple alert
    // Replace this with your actual navigation logic
    alert(`Navigating to ${aiType.name}...`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            AI Hub
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            Choose your specialized AI assistant for seamless event planning
          </p>
        </div>

        {/* AI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {AI_TYPES.map((card, index) => (
            <div 
              key={card.key} 
              onClick={() => handleCardClick(card)}
              className={`group cursor-pointer relative overflow-hidden rounded-3xl bg-gradient-to-br ${card.color} p-6 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 hover:-rotate-1 border border-white/10`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Pattern */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/5 transition-colors duration-300"></div>
              
              {/* Glow Effect */}
              <div className="absolute -inset-1 bg-gradient-to-r opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 rounded-3xl" 
                   style={{ background: `linear-gradient(45deg, ${card.color.split(' ')[1]}, ${card.color.split(' ')[3]})` }}>
              </div>

              {/* Content */}
              <div className="relative z-10">
                {/* Image */}
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 p-2">
                    <img 
                      src={card.image} 
                      alt={card.name}
                      className="w-full h-full object-contain rounded-xl"
                      onError={(e) => {
                        // Fallback if image doesn't load
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    {/* Fallback text if image fails to load */}
                    <div className="hidden text-2xl font-bold opacity-70">
                      {card.name.split(' ')[0]}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl md:text-2xl font-bold mb-3 text-center group-hover:text-white transition-colors duration-300">
                  {card.name}
                </h3>

                {/* Description */}
                <p className="text-sm md:text-base opacity-90 text-center leading-relaxed group-hover:opacity-100 transition-opacity duration-300">
                  {card.description}
                </p>

                {/* Arrow Icon */}
                <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 -top-2 -left-2 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-gray-400 text-sm">
            Click on any AI type to get started with specialized event planning
          </p>
        </div>
      </div>
    </div>
  );
}