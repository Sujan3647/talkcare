export type ServiceItem = {
  title: string;
  desc: string;
  image: string;
};

export type ServiceCategory = {
  slug: string;
  name: string;
  short: string;
  intro: string;
  image: string;
  helpsWith: string[];
  items: ServiceItem[];
};

export const sessionTypes = [
  { id: 'intro', name: 'Intro call', desc: 'A short first conversation to get to know us', duration: 15 },
  { id: 'individual', name: 'Individual', desc: 'One-on-one with your counsellor', duration: 50 },
  { id: 'couple', name: 'Couple', desc: 'You and your partner together', duration: 60 },
  { id: 'family', name: 'Family', desc: 'Two or more family members', duration: 75 },
  { id: 'child', name: 'Child & Teen', desc: 'For ages 8–18, with a parent', duration: 50 },
  { id: 'group', name: 'Group', desc: 'Small, guided support group', duration: 90 },
] as const;

export const sessionModes = [
  { id: 'video', name: 'Video call', desc: 'Face to face from home' },
  { id: 'voice', name: 'Voice call', desc: 'Talk without the camera' },
  { id: 'chat', name: 'Chat', desc: 'Write at your own pace' },
  { id: 'in-person', name: 'In person', desc: 'Visit our centre' },
] as const;

export const counsellingFormats = [
  {
    title: 'Individual',
    image: '/servicephoto/individualpgoto.png',
    desc: 'One-on-one personalised sessions with an expert counsellor to help you navigate your personal journey.',
  },
  {
    title: 'Group',
    image: '/servicephoto/groupphoto.png',
    desc: 'Connect with others in a supportive group environment led by professional therapists.',
  },
  {
    title: 'Child',
    image: '/servicephoto/childabuse.png',
    desc: 'Specialised support for children and adolescents to help them express their feelings and build resilience.',
  },
  {
    title: 'Cyber',
    image: '/servicephoto/cyberbully.jpg',
    desc: 'Safe and secure online support for digital harassment, bullying and online mental-health concerns.',
  },
];

export const services: ServiceCategory[] = [
  {
    slug: 'mental-health',
    name: 'Mental Health Counselling',
    short: 'Anxiety, depression, panic attacks and sleep problems.',
    intro:
      'Everyday worries can grow until they shape how you sleep, work and feel about yourself. Our counsellors use evidence-based approaches to help you understand what is happening, ease the symptoms and build tools that last.',
    image: '/servicephoto/anxi.png',
    helpsWith: ['Constant worry or overthinking', 'Low mood and loss of interest', 'Sudden waves of panic', 'Trouble falling or staying asleep', 'Feeling exhausted or numb'],
    items: [
      { title: 'Anxiety', desc: 'Overcome persistent worry with evidence-based therapy that restores calm and confidence.', image: '/servicephoto/anxi.png' },
      { title: 'Depression', desc: 'Find your way back to light with compassionate support and proven healing strategies.', image: '/servicephoto/depre.png' },
      { title: 'Panic Attack', desc: 'Manage sudden surges of fear with coping tools that restore safety and control.', image: '/servicephoto/panic.png' },
      { title: 'Sleep Problems', desc: 'Restore healthy sleep patterns through therapeutic guidance for deep, restful nights.', image: '/servicephoto/sleepingproblem.png' },
    ],
  },
  {
    slug: 'cyber-counselling',
    name: 'Cyber Counselling',
    short: 'Blackmail, cyber bullying, harassment and privacy breaches.',
    intro:
      'Being targeted online can feel inescapable because it follows you everywhere your phone goes. We offer confidential, judgement-free support to help you regain a sense of safety, think through next steps and recover emotionally.',
    image: '/servicephoto/cyber4.png',
    helpsWith: ['Threats or blackmail online', 'Bullying on social media or in groups', 'Leaked photos, videos or personal data', 'Fear, shame or isolation after an incident', 'Knowing what practical steps to take'],
    items: [
      { title: 'Blackmailing', desc: 'Expert guidance and emotional support for victims of online blackmail — helping you take back control.', image: '/servicephoto/cyber4.png' },
      { title: 'Cyber Bullying', desc: 'Professional counselling to overcome the impact of online bullying and rebuild your confidence.', image: '/servicephoto/cyber2.png' },
      { title: 'Cyber Harassment', desc: 'Safe, confidential sessions to address online harassment and reclaim your digital peace of mind.', image: '/servicephoto/cyber5.png' },
      { title: 'Privacy Breach', desc: 'Support for those affected by personal data, video, audio, or photo leaks — helping you heal and move forward.', image: '/servicephoto/dataleak.png' },
    ],
  },
  {
    slug: 'relationship-counselling',
    name: 'Relationship Counselling',
    short: 'Couples, communication, trust and heartbreak.',
    intro:
      'Relationships can be our greatest source of comfort and our deepest source of pain. Whether you come alone or together, we help you understand patterns, communicate honestly and decide what is right for you.',
    image: '/servicephoto/coupleproblem.jpg',
    helpsWith: ['Frequent arguments or distance', 'Broken trust or infidelity', 'Communication breakdowns', 'Breakups and one-sided love', 'Pre-marital questions'],
    items: [
      { title: 'Couple Counselling', desc: 'Having problems with your partner? We help couples talk better, rebuild trust, and feel close again.', image: '/servicephoto/coupleproblem.jpg' },
      { title: 'Emotionally Focused Counselling', desc: 'We help you and your partner understand your feelings and build a stronger, more loving relationship.', image: '/servicephoto/couple2.png' },
      { title: 'Cognitive Behavioral Counselling', desc: 'We help you spot negative thinking patterns and replace them with healthier ways to feel and act in relationships.', image: '/servicephoto/couple3.png' },
      { title: 'Breakup & One Sided Love', desc: "Going through a breakup or loving someone who doesn't love you back? We are here to help you heal and move on.", image: '/servicephoto/couple4.png' },
    ],
  },
  {
    slug: 'therapy-counselling',
    name: 'Therapy Counselling',
    short: 'ADHD, anger, bipolar disorder and OCD.',
    intro:
      'Some challenges need a structured, longer-term approach. Our therapists work alongside you — and your psychiatrist where relevant — to build routines, coping strategies and understanding that make daily life feel manageable again.',
    image: '/servicephoto/adhd.png',
    helpsWith: ['Difficulty focusing or staying organised', 'Anger that feels out of control', 'Extreme highs and lows in mood', 'Intrusive thoughts or repeated rituals', 'Supporting a diagnosis alongside medication'],
    items: [
      { title: 'ADHD', desc: 'Struggling to focus or sit still? We help you manage ADHD so you can feel calm, organised, and in control.', image: '/servicephoto/adhd.png' },
      { title: 'Anger Issues', desc: 'Getting angry too often or too quickly? We help you understand your anger and find better ways to handle it.', image: '/servicephoto/angerissue.png' },
      { title: 'Bipolar Disorder', desc: 'Feeling very high one day and very low the next? We are here to help you find balance and feel more stable.', image: '/servicephoto/biplordisorder.png' },
      { title: 'OCD', desc: "Stuck in repeated thoughts or habits you can't stop? We help you break free and feel more at ease every day.", image: '/servicephoto/ocd.png' },
    ],
  },
  {
    slug: 'career-counselling',
    name: 'Career Counselling',
    short: 'Assessments, clarity and workplace stress.',
    intro:
      'Career decisions carry pressure from every direction — family, finances, peers and your own expectations. We combine psychometric tools with honest conversation so you can choose a direction that genuinely fits you.',
    image: '/servicephoto/carre1.png',
    helpsWith: ['Choosing a stream, course or career', 'Feeling stuck or unfulfilled at work', 'Burnout and workplace stress', 'Conflicts with managers or colleagues', 'Career change at any age'],
    items: [
      { title: 'Psychometric Assessments', desc: 'Discover your strengths, personality traits, and ideal career paths through professional assessments.', image: '/servicephoto/carre1.png' },
      { title: 'Self-Assessment & Analysis', desc: 'Deep dive into your skills and interests to find clarity in your professional journey.', image: '/servicephoto/carrer2.png' },
      { title: 'Decision-Making Tension', desc: 'Feeling stuck between choices? We help you navigate career decisions with confidence and ease.', image: '/servicephoto/carrer3.png' },
      { title: 'Addressing Career Issues', desc: 'Overcome workplace stress, stagnation, and conflicts to build a fulfilling and successful career.', image: '/servicephoto/carrer4.png' },
    ],
  },
  {
    slug: 'life-counselling',
    name: 'Life Challenges',
    short: 'Major changes, grief and identity.',
    intro:
      'Life does not always go to plan. When change, loss or questions about who you are leave you unsteady, we offer a calm space to process what happened and rediscover your footing.',
    image: '/servicephoto/life.png',
    helpsWith: ['Relocation, job loss or starting over', 'Grief after losing someone', 'Questions about identity or sexuality', 'Coming out and family acceptance', 'Loneliness and life transitions'],
    items: [
      { title: 'Major Life Challenges', desc: 'Big changes like moving, job loss, or starting over? We help you adjust and feel strong again.', image: '/servicephoto/life.png' },
      { title: 'Grief & Loss', desc: 'Lost someone you love? A safe space to talk, cry, and slowly heal at your own pace.', image: '/servicephoto/life2.png' },
      { title: 'LGBTQ+ Support', desc: 'Struggling with identity or acceptance? Caring, judgment-free support for who you truly are.', image: '/servicephoto/life3.png' },
    ],
  },
  {
    slug: 'adolescent-counselling',
    name: 'Adolescent Counselling',
    short: 'Support for teens through their toughest years.',
    intro:
      'The teenage years bring rapid change — in the body, in friendships, at school and at home. We give young people a space where they are listened to without judgement, and help parents understand how to support them.',
    image: '/servicephoto/other_clean.png',
    helpsWith: ['Exam stress and academic pressure', 'Peer pressure and friendships', 'Body image and self-esteem', 'Anger, withdrawal or mood swings', 'Screen time and online safety'],
    items: [
      { title: 'Adolescent Male', desc: 'Facing anger, peer pressure, or confusion? We help young boys understand their emotions and grow with confidence.', image: '/servicephoto/male.png' },
      { title: 'Adolescent Female', desc: 'Dealing with body image, stress, or emotional changes? We offer a safe space for young girls to talk and heal.', image: '/servicephoto/female.png' },
      { title: 'All Adolescents', desc: 'No matter who you are, we provide inclusive and caring support to help every teenager feel heard and valued.', image: '/servicephoto/other_clean.png' },
    ],
  },
  {
    slug: 'parent-counselling',
    name: 'Parent Counselling',
    short: 'Parenting challenges and new-parent support.',
    intro:
      'Parenting is one of the most rewarding and most demanding roles there is. We help you reconnect with your child, manage difficult behaviour and look after your own wellbeing along the way.',
    image: '/servicephoto/parent1.png',
    helpsWith: ['Behavioural challenges at home', 'Communication with teenagers', 'Postpartum stress and low mood', 'Co-parenting after separation', 'Parental burnout'],
    items: [
      { title: 'Parenting Challenges', desc: 'Finding it hard to connect with your child or manage their behavior? We offer caring guidance to help you build a stronger, happier family.', image: '/servicephoto/parent1.png' },
      { title: 'New Parent Support', desc: 'Feeling overwhelmed by a new baby? We provide a safe space to talk through your stress and find balance in early parenthood.', image: '/servicephoto/parent2.jpg' },
    ],
  },
  {
    slug: 'family-counselling',
    name: 'Family Counselling',
    short: 'Divorce support and family conflicts.',
    intro:
      'Families carry long histories, and conflict can repeat across generations. We help every member feel heard, untangle old patterns and find a kinder way of living together — or apart.',
    image: '/servicephoto/div1.jpg',
    helpsWith: ['Constant conflict at home', 'Separation and divorce', 'Joint-family tensions', 'Supporting children through change', 'Rebuilding trust between members'],
    items: [
      { title: 'Divorce Support', desc: 'Going through a tough breakup or divorce? We help you handle the pain, find peace, and start fresh.', image: '/servicephoto/div1.jpg' },
      { title: 'Family Conflicts', desc: 'Arguing too much at home? We provide a safe space to heal hurt feelings and bring your family closer together.', image: '/servicephoto/devw2.png' },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
