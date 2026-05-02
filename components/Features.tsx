import React from 'react';

const features = [
  {
    title: "Individual",
    image: "/servicephoto/individualpgoto.png",
    desc: "One-on-one personalized sessions with expert counselors to help you navigate your personal journey."
  },
  {
    title: "Group",
    image: "/servicephoto/groupphoto.png",
    desc: "Connect with others in a supportive group environment led by professional therapists."
  },
  {
    title: "Child",
    image: "/servicephoto/childabuse.png",
    desc: "Specialized support for children and adolescents to help them express their feelings and build resilience."
  },
  {
    title: "Cyber",
    image: "/servicephoto/cyberbully.jpg",
    desc: "Safe and secure online support to address digital harassment, bullying, and online mental health concerns."
  }
];

export default function Features() {
  return (
    <section className="pb-0 pt-0 bg-white">
      <div className="max-w-[1200px] mx-auto px-5">
        {/* Header */}
        <div className="mb-16">
          <h2
            className="text-[1.5rem] md:text-[2rem] font-bold text-[#1A202C] leading-tight tracking-tight mb-5"
            style={{ fontFamily: "'Onest', sans-serif" }}
          >
            Elevate Your Well-being, <span className="text-[#2C7A7B]">Simplify Your Healing</span>
          </h2>
          <p className="text-gray-500 text-lg max-w-xl leading-relaxed">
            Discover a seamless world of professional counseling, personalized support, and secure conversations — all in one place.
          </p>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-200 mb-14" />

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="group">
              {/* Title */}
              <h3
                className="text-[0.75rem] font-semibold mb-4 tracking-tight whitespace-nowrap text-center !text-[#2C7A7B]"
                style={{ fontFamily: "'Onest', sans-serif" }}
              >
                {feature.title}
              </h3>

              {/* Image */}
              <div className="relative overflow-hidden rounded-2xl mb-5 h-[240px] bg-gray-50">
                <img
                  src={feature.image}
                  alt={feature.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Description */}
              <p className="text-gray-500 text-[0.92rem] leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
