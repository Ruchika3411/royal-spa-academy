export const SPA_SERVICES = [
  // Spa Treatments
  {
    id: 'swedish-massage',
    type: 'treatment',
    category: 'Spa Treatments',
    name: 'Royal Swedish Relaxation Massage',
    duration: '60 mins',
    price: 499,
    originalPrice: 999,
    description: 'गुनगुने हर्बल तेल से की जाने वाली सौम्य व आरामदायक मालिश, जो थकान मिटाए, शरीर में ताजगी लाए और तनाव दूर करे। (Gentle strokes with warm herbal oils to relieve fatigue & stress).',
    benefits: ['Full body stress relief (सम्पूर्ण तनाव से राहत)', 'Improves blood circulation (रक्त संचार में सुधार)', 'Deep muscular relaxation (गहरा शारीरिक आराम)'],
    image: '/images/hero-spa.jpg',
    popular: true,
  },
  {
    id: 'deep-tissue',
    type: 'treatment',
    category: 'Spa Treatments',
    name: 'Deep Tissue Muscle Therapy',
    duration: '60 mins',
    price: 999,
    originalPrice: 1999,
    description: 'पीठ के पुराने दर्द, नसों की जकड़न और गर्दन के तनाव को दूर करने के लिए विशेष डीप प्रेशर मसाज। (Targeted deep pressure for chronic back knots & stiffness).',
    benefits: ['Relieves chronic stiffness (पुराने दर्द व जकड़न से राहत)', 'Post-workout recovery (मांसपेशियों की तेज रिकवरी)', 'Realigns deeper muscle layers (गहरे खिंचाव को ठीक करे)'],
    image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=700&q=80',
    popular: true,
  },
  {
    id: 'ayurvedic-potli',
    type: 'treatment',
    category: 'Spa Treatments',
    name: 'Full Body Massage',
    duration: '75 mins',
    price: 1999,
    originalPrice: 2999,
    description: 'हल्के गर्म औषधीय तेलों से पूरे शरीर की आरामदायक मालिश, जो जोड़ों के दर्द, थकान और तनाव को दूर कर बदन में नई स्फूर्ति व ताज़गी लाए। (Full body relaxation therapy with warm herbal oils for deep relief).',
    benefits: ['Relieves joint & body pain (जोड़ों व बदन दर्द से राहत)', 'Harmonizes body & mind (शरीर और मन को शांति दे)', 'Flushes deep toxins (शरीर की थकान व टॉक्सिन्स दूर करे)'],
    image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=700&q=80',
    popular: false,
  },
  {
    id: 'head-shoulder-express',
    type: 'treatment',
    category: 'Spa Treatments',
    name: 'Head, Neck & Shoulder Express Care',
    duration: '45 mins',
    price: 1299,
    originalPrice: 1699,
    description: 'शांत लेवेंडर तेल और विशेष एक्यूप्रेशर थैरेपी, जो सिरदर्द, गर्दन की जकड़न और कंधों के तनाव को तुरंत दूर करे। (Targeted acupressure for head, neck & shoulder stiffness).',
    benefits: ['Relieves tension headaches (सिरदर्द व मानसिक तनाव से राहत)', 'Quick office fatigue reset (दिनभर की थकान व सुस्ती दूर)', 'Eases upper back tension (गर्दन व कंधों की जकड़न से आराम)'],
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80',
    popular: false,
  },

  // Academy Courses & Training
  {
    id: 'spa-therapist-diploma',
    type: 'course',
    category: 'Academy Courses',
    name: 'Certified Professional Spa Therapist Diploma',
    duration: '4 Weeks Course',
    price: 1499,
    originalPrice: 2999,
    description: 'स्वीडिश व डीप टिश्यू मसाज, क्लाइंट हाइजीन और 5-स्टार स्पा थेरेपी की संपूर्ण प्रैक्टिकल ट्रेनिंग, 100% जॉब प्लेसमेंट सहायता के साथ। (Comprehensive hands-on training in professional spa therapies with placement support).',
    benefits: ['Govt./ISO recognized certificate (मान्यता प्राप्त सर्टिफिकेट)', 'Hands-on practical training (लाइव प्रैक्टिकल ट्रेनिंग)', '100% job placement assistance (100% जॉब प्लेसमेंट सहायता)'],
    image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80',
    popular: true,
  },
  {
    id: 'aromatherapy-certification',
    type: 'course',
    category: 'Academy Courses',
    name: 'Certified Master Aromatherapy Course',
    duration: '2 Weeks Course',
    price: 1999,
    originalPrice: 2999,
    description: 'एसेंशियल ऑइल्स (सुगंधित तेल) का मिश्रण, सुरक्षा नियम और विशेष रिलैक्सेशन थेरेपी की संपूर्ण मास्टर क्लास। (Master essential oil blending, safety & luxury relaxation therapy).',
    benefits: ['Official Academy Certificate (ऑफिशियल एकेडमी सर्टिफिकेट)', 'Free Essential Oil Starter Kit (फ्री ऑइल स्टार्टर किट)', 'Flexible weekend/weekday batches (सुविधानुसार फ्लेक्सिबल बैच)'],
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=700&q=80',
    popular: false,
  },
  {
    id: 'ayurvedic-panchakarma-training',
    type: 'course',
    category: 'Academy Courses',
    name: 'Ayurvedic Massage & Shirodhara Certification',
    duration: '3 Weeks Course',
    price: 1999,
    originalPrice: 2999,
    description: 'अभ्यंग, शिरोधारा सेटअप, आयुर्वेदिक हर्बल पोटली तैयार करने और पारंपरिक बॉडी थेरेपी की लाइव प्रैक्टिकल ट्रेनिंग। (Practical training on Abhyanga, Shirodhara & authentic Ayurvedic therapies).',
    benefits: ['Authentic Ayurvedic syllabus (प्रामाणिक आयुर्वेदिक पाठ्यक्रम)', 'Live practical session (लाइव प्रैक्टिकल अनुभव)', 'Career guidance & mentorship (करियर गाइडेंस व मेंटरशिप)'],
    image: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=700&q=80',
    popular: false,
  },

  // Digital E-Book & Guide
  {
    id: 'massage-ebook-guide',
    type: 'ebook',
    category: 'Digital E-Book & Guide',
    name: 'Professional Massage Career & Client Guide (E-Book)',
    duration: 'Instant Digital Delivery',
    price: 199,
    originalPrice: 1999,
    description: 'स्टेप-बाय-स्टेप संपूर्ण गाइड: स्थानीय क्षेत्र में प्रोफेशनल मसाज सर्विस कैसे दें, हाई-पेइंग क्लाइंट्स (₹1500-₹4000/hr) कैसे प्राप्त करें, और सुरक्षित तरीके से काम कैसे करें।',
    benefits: [
      '1 घंटे की सर्विस पर ₹1500 - ₹4000 कमाने का तरीका',
      'सुरक्षित और गोपनीय तरीके से काम करने के टिप्स',
      '2 Resources (PDF + Link), तुरंत डिजिटल एक्सेस व ईमेल पर डिलीवरी'
    ],
    image: '/images/hero-spa.jpg',
    popular: true,
  }
];

export const WHY_CHOOSE_US = [
  {
    title: 'Certified Master Therapists & Trainers',
    desc: 'All therapies and training modules are led by certified wellness experts with 10+ years of industry experience.',
  },
  {
    title: '100% Organic & Medicated Oils',
    desc: 'We use pure, cold-pressed plant extracts and authentic herbal decoctions free from harmful chemicals.',
  },
  {
    title: 'Recognized Academy Certification',
    desc: 'Our academy diplomas provide authorized certification and verified placement assistance across top luxury spas and hotels.',
  },
  {
    title: 'Hygienic, Private & Peaceful Ambience',
    desc: 'Sanitized private therapy suites, soothing aroma, calming music, and attentive hospitable staff.',
  }
];

export const FAQS = [
  {
    q: 'How do I buy and receive the Career E-Book?',
    a: 'Simply click "Buy E-Book Now", scan the QR code or tap Google Pay / PhonePe / Paytm to transfer ₹199 directly to access your E-Book PDF & guide link.'
  },
  {
    q: 'What payment apps are supported for direct payment?',
    a: 'We support all UPI apps including Google Pay (GPay), PhonePe, Paytm, BHIM, CRED, Amazon Pay, or any bank UPI QR code scanner.'
  },
  {
    q: 'Do I get job placement after completing an Academy course?',
    a: 'Yes! Our Certified Professional Spa Therapist Diploma includes 100% placement support in reputed wellness centers, resorts, and luxury salons.'
  },
  {
    q: 'Can I reschedule my appointment?',
    a: 'Yes, appointments can be easily rescheduled by contacting our concierge on phone or email with at least 3 hours prior notice.'
  }
];
