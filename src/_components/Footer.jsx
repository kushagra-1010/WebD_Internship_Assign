import React from 'react';

const cardData = [
  {
    image: '/card1.png',
    title: 'A Resume Format That Gets You Interviews',
    description:
      'Get a professionally written, keyword-optimized resume that lands in recruiter inboxes.',
  },
  {
    image: '/card2.png',
    title: 'A Cover Letter Style That Stands Out Strong',
    description:
      'Stand out with a cover letter that speaks directly to the role and reflects your strengths.',
  },
  {
    image: '/card3.png',
    title: 'A LinkedIn Profile That Works For You',
    description:
      'Attract the right eyes, start conversations, and show up in recruiter searches.',
  },
  {
    image: '/card5.png',
    title: 'An Interview Strategy That Builds Confidence',
    description:
      'Interview preparation with real HR professionals so you speak clearly confidently.',
  },
];

const Footer = () => {
  return (
    <section className="bg-gray-50 py-12 sm:py-16 lg:py-24">
      <div className="text-center px-4 max-w-7xl mx-auto">

        <span className="bg-pink-100 text-gray-800 font-semibold py-2 px-4 rounded-md text-sm">
          What You Get
        </span>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-6 max-w-4xl mx-auto leading-tight">
          You're Not Just{' '}
          <span className="text-red-500">Another Applicant</span> And Your
          Resume Shouldn't Look Like One
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12 sm:mt-16">
          {cardData.map((card, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 text-center shadow-lg 
                         border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex justify-center mb-5">
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-32 sm:h-36 object-contain transition-transform duration-300 hover:scale-105"
                />
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-3 leading-tight">
                {card.title}
              </h3>

              <p className="text-gray-600 text-sm leading-relaxed">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Footer;
