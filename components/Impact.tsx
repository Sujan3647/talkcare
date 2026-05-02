import React from 'react';

export default function Impact() {
  return (
    <section className="pb-12 pt-0 bg-white">
      {/* Header */}
      <div className="max-w-[1200px] mx-auto px-5 text-center mb-16">
        <h2 className="text-[2.5rem] md:text-5xl font-bold text-[#1A202C] mb-4 tracking-tight leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
          Counselling services to support you<br /><span className="text-[#2C7A7B]">We’re here to listen and help</span>
        </h2>
        <p className="text-gray-500 text-lg">
          A calm and supportive space to talk, be understood, and find guidance through life’s challenges
        </p>
      </div>

      {/* Masonry Grid */}
      <div className="max-w-[1200px] mx-auto px-5">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6">
          
          {/* Item 1: Motivational Card */}
          <div className="mb-6 break-inside-avoid bg-gray-50 rounded-3xl p-8 shadow-sm border border-gray-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
            <p className="text-gray-800 leading-relaxed font-medium text-lg">
              "Share your thoughts with us — no matter how big or small. We're here to listen, understand, and walk beside you on your journey to healing."
            </p>
          </div>

          {/* Item 2: Service Image (Tall) */}
          <div className="mb-6 break-inside-avoid relative group h-[460px] -mt-16 transition-all duration-300 hover:-translate-y-1">
            <img src="/servicephoto/woman.png" alt="Mental Health Support" className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" />
          </div>

          {/* Item 3: Service Image (Medium) */}
          <div className="mb-6 break-inside-avoid relative rounded-3xl overflow-hidden group h-[380px] shadow-[0_4px_20px_rgba(0,0,0,0.08)] border border-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)] bg-white">
            <img src="/servicephoto/anxiety disorder.jpg" alt="Anxiety Disorder" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>

          {/* Item 4: Motivational Card */}
          <div className="mb-6 break-inside-avoid bg-gray-50 rounded-3xl p-8 shadow-sm border border-gray-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
            <p className="text-gray-800 leading-relaxed font-medium text-lg">
              "You don't have to face it alone. Tell us what's on your mind — we solve, we support, and we care deeply about your well-being."
            </p>
          </div>

          {/* Item 5: Motivational Card */}
          <div className="mb-6 break-inside-avoid bg-gray-50 rounded-3xl p-8 shadow-sm border border-gray-100 transition-transform duration-300 hover:-translate-y-1 hover:shadow-md">
            <p className="text-gray-800 leading-relaxed font-medium text-lg">
              "Every step forward matters. We're here to help you find clarity, strength, and peace — because you deserve to feel better."
            </p>
          </div>

          {/* Item 6: Video Testimonial (Medium) */}
          <div className="mb-6 break-inside-avoid relative group h-[400px] transition-all duration-300 hover:-translate-y-1">
            <img src="/servicephoto/divorce.jpg" alt="Mental Health Support" className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105" />
          </div>

        </div>
      </div>
    </section>
  );
}
