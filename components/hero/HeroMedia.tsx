"use client";

export default function HeroMedia() {
  const photos = [
    { src: "/images/hero_therapist_1777561346543.png", alt: "Counsellor 1", rotate: "-4deg" },
    { src: "/images/about_image_1_1777561557643.png", alt: "Counsellor 2", rotate: "0deg" },
    { src: "/images/service_specific_anxiety_1777564958039.png", alt: "Counsellor 3", rotate: "4deg" },
  ];

  const stats = [
    { label: "Therapists from over 120 countries worldwide", value: "1.5M+" },
    { label: "Minutes of online counseling sessions", value: "5.3B" },
    { label: "Of mental health value delivered through our platform", value: "$2.8B" },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>

      {/* 3 Tilted Photos Row */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '24px', padding: '50px 20px 60px', position: 'relative', flexWrap: 'wrap' }}>

        {photos.map((photo, i) => (
          <div key={i} style={{ position: 'relative' }}>
            {/* Sparkle decoration between photos */}
            {i < photos.length - 1 && (
              <svg 
                style={{ position: 'absolute', right: '-20px', top: '30%', zIndex: 5, width: '28px', height: '28px' }} 
                viewBox="0 0 24 24" fill="none"
              >
                <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z" fill="#5BC0BE" opacity="0.7" />
              </svg>
            )}
            <div
              style={{
                width: 'clamp(200px, 25vw, 300px)',
                height: 'clamp(250px, 30vw, 360px)',
                borderRadius: '20px',
                overflow: 'hidden',
                transform: `rotate(${photo.rotate})`,
                transition: 'transform 0.4s ease, box-shadow 0.4s ease',
                boxShadow: '0 12px 30px rgba(0,0,0,0.08)',
                cursor: 'pointer',
              }}
              onMouseOver={(e) => { e.currentTarget.style.transform = `rotate(0deg) translateY(-10px)`; e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)'; }}
              onMouseOut={(e) => { e.currentTarget.style.transform = `rotate(${photo.rotate})`; e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.08)'; }}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </div>
        ))}
      </div>


    </div>
  );
}
