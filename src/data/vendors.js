/**
 * Palestinian Wedding Vendors Data
 * 
 * EDUCATIONAL CONCEPT: How does data structure influence user experience?
 * 
 * Think about how a skilled wedding planner organizes their vendor directory.
 * They don't just keep a random list of contacts - they categorize vendors by
 * service type, note their geographic coverage, track pricing information, and
 * maintain quality ratings based on client experiences.
 * 
 * This data structure replicates that professional organization in digital form.
 * Each vendor object contains the essential information couples need for
 * decision-making: what they provide (type), where they operate (city), what
 * they charge (price), and how to reach them (contact).
 * 
 * The cultural authenticity in vendor names and specializations demonstrates
 * understanding of Palestinian wedding traditions and builds trust with families
 * planning their celebrations. Real vendor types like Zaffa musicians and
 * traditional hall styles reflect the actual Palestinian wedding ecosystem.
 * 
 * This data becomes the foundation for sophisticated features like:
 * - Location-based vendor filtering
 * - Budget-conscious recommendations  
 * - Cultural tradition matching
 * - Vendor portfolio integration
 * - Community rating systems
 */

/**
 * Sample Palestinian Wedding Vendors
 * 
 * These vendors represent authentic Palestinian wedding service providers
 * across different cities and specializations. The variety demonstrates
 * the rich ecosystem of celebration professionals who understand cultural
 * traditions while providing modern wedding planning services.
 * 
 * Each vendor includes all the information couples need for initial
 * evaluation and contact, structured consistently for reliable
 * application functionality.
 */
export const vendors = [
  
  // ===================================================================
  // WEDDING HALLS: Traditional and Modern Palestinian Celebration Venues
  // ===================================================================
  
  /**
   * Wedding halls represent the foundation of Palestinian celebrations,
   * providing the physical space where families gather to celebrate love
   * and cultural continuity. These venues often reflect both traditional
   * architecture and modern amenities.
   */
  {
    id: 'hall_001',
    type: 'hall',
    name: 'Al-Quds Grand Wedding Hall',
    city: 'Jerusalem',
    price: 8500,
    contact: '+970-2-628-4567',
    rating: 4.8,
    image: 'https://via.placeholder.com/300x200?text=Al-Quds+Grand+Hall',
    description: 'Elegant traditional hall in the heart of Jerusalem, accommodating up to 400 guests with authentic Palestinian architectural elements and modern amenities.',
    capacity: 400,
    features: ['Traditional Architecture', 'Modern Sound System', 'Bridal Suite', 'Parking']
  },
  
  {
    id: 'hall_002', 
    type: 'hall',
    name: 'Bethlehem Heritage Center',
    city: 'Bethlehem',
    price: 6800,
    contact: '+970-2-274-3892',
    rating: 4.6,
    image: 'https://via.placeholder.com/300x200?text=Bethlehem+Heritage+Center',
    description: 'Historic venue celebrating Palestinian cultural heritage, perfect for traditional wedding celebrations with authentic atmosphere.',
    capacity: 300,
    features: ['Heritage Decor', 'Garden Area', 'Cultural Artifacts', 'Traditional Music Setup']
  },
  
  {
    id: 'hall_003',
    type: 'hall', 
    name: 'Hebron Palace Wedding Hall',
    city: 'Hebron',
    price: 7200,
    contact: '+970-2-222-8901',
    rating: 4.5,
    image: 'https://via.placeholder.com/300x200?text=Hebron+Palace+Hall',
    description: 'Luxurious wedding hall combining traditional Palestinian hospitality with contemporary elegance and professional service.',
    capacity: 350,
    features: ['Luxury Interiors', 'Professional Lighting', 'Catering Kitchen', 'Valet Parking']
  },

  // ===================================================================  
  // BEAUTY SALONS: Bridal Preparation and Traditional Beauty Services
  // ===================================================================
  
  /**
   * Beauty salons play a crucial role in Palestinian wedding traditions,
   * providing not just cosmetic services but participating in cultural
   * rituals like henna preparation and bridal beautification ceremonies
   * that connect generations of women in celebration.
   */
  {
    id: 'salon_001',
    type: 'salon',
    name: 'Jasmine Bridal Beauty Studio', 
    city: 'Al-Eizariya',
    price: 450,
    contact: '+970-2-279-5634',
    rating: 4.9,
    image: 'https://via.placeholder.com/300x200?text=Jasmine+Beauty+Studio',
    description: 'Premier bridal beauty studio specializing in traditional Palestinian bridal makeup and henna artistry with modern styling techniques.',
    services: ['Bridal Makeup', 'Henna Design', 'Hair Styling', 'Manicure & Pedicure'],
    expertise: ['Traditional Henna', 'Modern Bridal Looks', 'Cultural Styling']
  },
  
  {
    id: 'salon_002',
    type: 'salon',
    name: 'Beit Jala Beauty Lounge',
    city: 'Beit Jala', 
    price: 380,
    contact: '+970-2-276-4521',
    rating: 4.7,
    image: 'https://via.placeholder.com/300x200?text=Beit+Jala+Beauty+Lounge',
    description: 'Full-service beauty lounge offering comprehensive bridal packages with expertise in both traditional and contemporary wedding beauty.',
    services: ['Bridal Packages', 'Skin Treatments', 'Hair & Makeup', 'Bridal Party Services'],
    expertise: ['Group Bookings', 'Traditional Techniques', 'Luxury Treatments']
  },

  // ===================================================================
  // WEDDING PLANNERS: Professional Coordination and Cultural Guidance  
  // ===================================================================
  
  /**
   * Palestinian wedding planners provide essential coordination services
   * while ensuring cultural traditions are properly observed and family
   * expectations are met. They navigate both logistical complexity and
   * cultural significance with professional expertise.
   */
  {
    id: 'planner_001',
    type: 'planner',
    name: 'Nour Al-Zahra Wedding Planning',
    city: 'Al-Ram',
    price: 2800,
    contact: '+970-2-234-7890', 
    rating: 4.8,
    image: 'https://via.placeholder.com/300x200?text=Nour+Al-Zahra+Planning',
    description: 'Experienced wedding planning service specializing in traditional Palestinian celebrations with modern organizational expertise.',
    services: ['Full Wedding Coordination', 'Vendor Management', 'Cultural Consultation', 'Timeline Planning'],
    specializations: ['Traditional Ceremonies', 'Large Family Events', 'Cultural Integration']
  },
  
  {
    id: 'planner_002',
    type: 'planner', 
    name: 'Jerusalem Wedding Consultants',
    city: 'Jerusalem',
    price: 3200,
    contact: '+970-2-581-2345',
    rating: 4.6,
    image: 'https://via.placeholder.com/300x200?text=Jerusalem+Wedding+Consultants', 
    description: 'Professional wedding consulting firm with deep expertise in Palestinian wedding traditions and modern celebration coordination.',
    services: ['Comprehensive Planning', 'Budget Management', 'Vendor Coordination', 'Day-of Management'],
    specializations: ['Cultural Traditions', 'Multi-Day Celebrations', 'Family Coordination']
  },

  // ===================================================================
  // ZAFFA MUSICIANS: Traditional Palestinian Wedding Music and Procession
  // ===================================================================
  
  /**
   * Zaffa represents one of the most joyful and culturally significant
   * aspects of Palestinian weddings. These musical processions connect
   * couples to their heritage while creating unforgettable celebration
   * moments that honor tradition and express community joy.
   */
  {
    id: 'zaffa_001',
    type: 'zaffa',
    name: 'Al-Andalus Traditional Zaffa',
    city: 'Hebron',
    price: 1200,
    contact: '+970-2-220-6789',
    rating: 4.9,
    image: 'https://via.placeholder.com/300x200?text=Al-Andalus+Zaffa',
    description: 'Authentic Palestinian Zaffa troupe featuring traditional musicians, singers, and cultural performers for memorable wedding processions.',
    instruments: ['Oud', 'Tabla', 'Mijwiz', 'Daf'],
    performance: ['Traditional Songs', 'Cultural Dance', 'Procession Music', 'Celebration Chants']
  },
  
  {
    id: 'zaffa_002',
    type: 'zaffa', 
    name: 'Bethlehem Folk Music Ensemble',
    city: 'Bethlehem',
    price: 980,
    contact: '+970-2-274-5612',
    rating: 4.7,
    image: 'https://via.placeholder.com/300x200?text=Bethlehem+Folk+Ensemble',
    description: 'Professional folk music ensemble preserving Palestinian musical heritage through authentic wedding entertainment and cultural education.',
    instruments: ['Traditional Percussion', 'String Instruments', 'Folk Vocals'],
    performance: ['Heritage Songs', 'Interactive Music', 'Cultural Education', 'Community Engagement']
  },
  
  {
    id: 'zaffa_003',
    type: 'zaffa',
    name: 'Jerusalem Cultural Orchestra',
    city: 'Jerusalem', 
    price: 1450,
    contact: '+970-2-628-9012',
    rating: 4.8,
    image: 'https://via.placeholder.com/300x200?text=Jerusalem+Cultural+Orchestra',
    description: 'Premier cultural orchestra combining traditional Palestinian music with contemporary arrangements for elegant wedding celebrations.',
    instruments: ['Full Orchestra', 'Traditional & Modern', 'Vocal Ensemble'],
    performance: ['Classical Palestinian', 'Modern Arrangements', 'Custom Repertoire', 'Professional Production']
  }
  
];

/**
 * Vendor Data Export and Usage Notes
 * 
 * This data structure supports various application features:
 * 
 * 1. **Filtering and Search**: City and type fields enable location and service filtering
 * 2. **Budget Planning**: Price information supports budget calculations and recommendations  
 * 3. **Quality Assessment**: Rating system helps couples make informed decisions
 * 4. **Contact Management**: Direct communication channels for vendor coordination
 * 5. **Cultural Education**: Descriptions and specializations preserve cultural knowledge
 * 
 * Future enhancements might include:
 * - Real vendor photos and portfolios
 * - Availability calendars and booking integration
 * - Customer review and rating systems
 * - Detailed service package information
 * - Cultural tradition educational content
 * - Multi-language support for Arabic content
 * 
 * The data structure remains flexible for these future expansions while
 * providing complete functionality for current application needs.
 */

export default vendors;