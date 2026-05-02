import Link from 'next/link';

const images = [
  "/images/service_feeling_low_1777561381905.png",
  "/images/service_cyber_1777561397598.png",
  "/images/service_harassment_1777561414106.png",
  "/images/service_relationship_1777561437237.png",
  "/images/service_parent_1777561453891.png",
  "/images/service_family_1777561470756.png",
  "/images/service_career_1777561486707.png",
  "/images/service_identity_1777561505672.png",
  "/images/service_adolescent_1777561528425.png",
  "/images/service_therapy_1777561543416.png",
  "/images/hero_client_1777561367475.png",
  "/images/hero_therapist_1777561346543.png",
  "/images/about_image_1_1777561557643.png",
  "/images/about_image_2_1777561573593.png",
];

let globalImageCounter = 0;
const getImage = () => {
  const img = images[globalImageCounter % images.length];
  globalImageCounter++;
  return img;
};

const categories = [
  {
    heading: "Feeling low, anxious & overwhelmed",
    items: [
      { name: "Anxiety", desc: "Support and strategies to manage anxiety.", image: "/images/service_specific_anxiety_1777564958039.png" },
      { name: "Depression", desc: "Compassionate care for depression.", image: "/images/stock_depression.jpg" },
      { name: "Panic attack", desc: "Tools to overcome panic attacks.", image: "/images/stock_panic.jpg" },
      { name: "Sleep Problem", desc: "Counselling for better rest.", image: "/images/stock_sleep.jpg" },
      { name: "Stress", desc: "Effective stress management.", image: "/images/stock_stress.jpg" }
    ]
  },
  {
    heading: "Cyber Counselling",
    items: [
      { name: "Fraud", desc: "Support for victims of fraud.", image: getImage() },
      { name: "Cyber Harassment", desc: "Navigating digital harassment.", image: getImage() },
      { name: "Cyber bullying", desc: "Help with online bullying.", image: getImage() },
      { name: "Number Leak", desc: "Counselling for privacy breaches.", image: getImage() },
      { name: "Leak Data", desc: "Support after data leaks.", image: getImage() },
      { name: "Financial Fraud", desc: "Coping with financial scams.", image: getImage() },
      { name: "Cyber blackmailing", desc: "Expert guidance for blackmail victims.", image: getImage() }
    ]
  },
  {
    heading: "Harassment",
    items: [
      { name: "Torture", desc: "Trauma and recovery support.", image: getImage() },
      { name: "Sexual harassment", desc: "Safe space for survivors.", image: getImage() },
      { name: "Bullying", desc: "Overcoming bullying trauma.", image: getImage() },
      { name: "Girls issues", desc: "Dedicated support for young women.", image: getImage() },
      { name: "Parent issues", desc: "Resolving family conflicts.", image: getImage() },
      { name: "Personal Problem", desc: "Individualized care for personal struggles.", image: getImage() }
    ]
  },
  {
    heading: "Relationship problems",
    items: [
      { name: "Relationship issues", desc: "Navigating difficult partnerships.", image: getImage() },
      { name: "Breakup problem", desc: "Healing after a breakup.", image: getImage() },
      { name: "One-sided love (love sickness)", desc: "Counselling for love sickness.", image: getImage() }
    ]
  },
  {
    heading: "Parent Struggles",
    items: [
      { name: "Parenting Challenges", desc: "Guidance for raising children.", image: getImage() },
      { name: "New parent support", desc: "Help for navigating early parenthood.", image: getImage() }
    ]
  },
  {
    heading: "Family issues",
    items: [
      { name: "Divorce problem", desc: "Support during and after divorce.", image: getImage() },
      { name: "Family conflicts", desc: "Mediation and family healing.", image: getImage() }
    ]
  },
  {
    heading: "Career Counselling",
    items: [
      { name: "School student", desc: "Academic and future planning.", image: getImage() },
      { name: "College/university student", desc: "Career direction and choices.", image: getImage() },
      { name: "Working professionals", desc: "Advancement and workplace stress.", image: getImage() }
    ]
  },
  {
    heading: "Life transition & Identity",
    items: [
      { name: "Major life challenges", desc: "Navigating big changes.", image: getImage() },
      { name: "Grief and loss", desc: "Bereavement counselling.", image: getImage() },
      { name: "LGBTQ+ Support", desc: "Affirming care and identity support.", image: getImage() }
    ]
  },
  {
    heading: "Adolescent concerns",
    items: [
      { name: "Male", desc: "Specific support for adolescent males.", image: getImage() },
      { name: "Female", desc: "Specific support for adolescent females.", image: getImage() },
      { name: "Others", desc: "Inclusive care for all adolescents.", image: getImage() }
    ]
  },
  {
    heading: "Therapy counselling",
    items: [
      { name: "ADHD", desc: "Management and coping strategies.", image: getImage() },
      { name: "Anger issues", desc: "Techniques for emotional regulation.", image: getImage() },
      { name: "Bipolar disorder", desc: "Support for mood swings.", image: getImage() },
      { name: "OCD", desc: "Therapy for obsessive-compulsive traits.", image: getImage() }
    ]
  }
];

export default function ServiceSlider() {
  return (
    <div className="section-content-block" style={{ marginTop: '20px' }}>
      {categories.map((category, catIndex) => (
        <div key={catIndex} style={{ marginBottom: '80px' }}>
          
          <div className="center-title-block" style={{ marginBottom: '40px', textAlign: 'center' }}>
            <div className="section-title-box">
              <h2 className="section-title" style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', color: '#000000', WebkitTextFillColor: '#000000', fontFamily: "'Instrument Serif', Georgia, serif", fontWeight: 400, letterSpacing: '0.01em' }}>
                {category.heading}
              </h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
            {category.items.map((service, index) => (
              <Link 
                key={index} 
                href={`/services/${service.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`} 
                className="service-item-box w-inline-block service-card" 
                style={{ display: 'flex', flexDirection: 'column', height: '100%', textDecoration: 'none', overflow: 'hidden', borderRadius: '16px' }}
              >
                <div className={`service-image-box ${index % 2 !== 0 ? 'style2' : ''}`} style={{ height: '220px', width: '100%', position: 'relative' }}>
                  <img loading="lazy" src={service.image} alt={service.name} className="service-image" style={{ width: '100%', height: '100%', objectFit: 'cover', borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }} />
                  <div className="image-hover-overlay" style={{ borderTopLeftRadius: '16px', borderTopRightRadius: '16px' }}></div>
                </div>
                <div className="service-content-box" style={{ flexGrow: 1, padding: '24px', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--secondary-bg)', borderBottomLeftRadius: '16px', borderBottomRightRadius: '16px' }}>
                  <div className="service-title-box" style={{ marginBottom: '12px' }}>
                    <h3 className="service-title" style={{ fontSize: '1.25rem', lineHeight: '1.3', margin: 0, fontWeight: 700, color: 'var(--text-main)' }}>
                      {service.name}
                    </h3>
                  </div>
                  <div className="service-desc-box" style={{ flexGrow: 1, marginBottom: '20px' }}>
                    <p className="service-desc" style={{ fontSize: '0.95rem', margin: 0, color: 'var(--text-muted)', lineHeight: '1.5' }}>
                      {service.desc}
                    </p>
                  </div>
                  <div className="button-box" style={{ marginTop: 'auto' }}>
                    <span className="primary-button w-button" style={{ display: 'inline-block', width: '100%', textAlign: 'center', padding: '12px 20px', fontSize: '1rem', borderRadius: '8px' }}>
                      Book Now
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}


