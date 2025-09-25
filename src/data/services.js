/**
 * Palestinian Wedding Services Data Structure
 * 
 * EDUCATIONAL CONCEPT: How does service categorization influence user decision-making?
 * 
 * Imagine walking into a massive wedding expo where hundreds of vendors are
 * scattered randomly without any organization. You'd feel overwhelmed and
 * wouldn't know where to start looking for what you need. Now imagine the
 * same expo organized into clear sections - Reception Venues, Beauty Services,
 * Entertainment, Planning Coordination. Suddenly, the overwhelming becomes manageable.
 * 
 * This data structure creates that same organizational clarity in digital form.
 * We're not just listing services randomly - we're creating what cognitive
 * psychologists call "mental models" that help couples understand the
 * landscape of wedding planning decisions they need to make.
 * 
 * The categories reflect how Palestinian families actually think about and
 * discuss wedding planning. When a family talks about wedding preparations,
 * they naturally organize their conversations around these functional areas:
 * where to celebrate, how to look beautiful, who will coordinate everything,
 * and how to honor cultural traditions.
 * 
 * Each category includes not just basic service options, but contextual
 * information that helps couples understand what each choice involves and
 * why it might matter for their specific celebration vision.
 */

/**
 * Service Categories with Palestinian Wedding Context
 * 
 * These categories represent the major decision areas that couples navigate
 * during wedding planning. The structure supports both initial planning
 * (helping couples understand what they need to decide) and ongoing
 * management (organizing vendors and services they've selected).
 * 
 * The detailed option descriptions provide educational value, helping couples
 * who might be unfamiliar with certain aspects of Palestinian wedding
 * traditions understand their choices and cultural significance.
 */
export const services = [
  
  // ===================================================================
  // WEDDING HALLS: The Foundation of Palestinian Celebration Spaces
  // ===================================================================
  
  /**
   * Wedding halls represent the most fundamental decision in Palestinian
   * wedding planning. The venue choice influences every other aspect of
   * the celebration - guest capacity, catering options, decoration
   * possibilities, and even cultural traditions that can be incorporated.
   * 
   * Palestinian wedding halls often reflect community values and cultural
   * aesthetics, serving as more than just event spaces but as venues that
   * honor tradition while accommodating modern celebration needs.
   */
  {
    id: 'halls',
    category: 'Wedding Halls',
    description: 'Celebration venues that provide the foundation for your wedding festivities, from intimate family gatherings to grand community celebrations.',
    icon: 'business', // Material Icons reference for UI components
    priority: 1, // Indicates typical planning order priority
    budgetPercentage: '40-50%', // Typical percentage of wedding budget
    options: [
      {
        id: 'traditional_hall',
        name: 'Traditional Palestinian Hall',
        description: 'Venues featuring authentic Palestinian architectural elements, cultural decor, and spaces designed for traditional celebration customs.',
        features: ['Cultural Architecture', 'Traditional Decor', 'Community Seating', 'Heritage Elements'],
        capacity: '200-500 guests',
        priceRange: '$5,000 - $12,000',
        considerations: ['Authentic atmosphere', 'Cultural appropriateness', 'Family expectations', 'Traditional ceremony space']
      },
      {
        id: 'modern_hall',
        name: 'Modern Event Hall',
        description: 'Contemporary venues with modern amenities, flexible layouts, and professional event services for couples seeking elegant simplicity.',
        features: ['Modern Amenities', 'Flexible Layout', 'Professional Lighting', 'Audio/Visual Systems'],
        capacity: '150-400 guests',
        priceRange: '$6,000 - $15,000',
        considerations: ['Modern conveniences', 'Professional service', 'Customization options', 'Technology integration']
      },
      {
        id: 'garden_venue',
        name: 'Garden & Outdoor Venue',
        description: 'Beautiful outdoor spaces that combine natural beauty with celebration infrastructure for romantic, nature-inspired weddings.',
        features: ['Natural Beauty', 'Outdoor Ceremony Space', 'Garden Photography', 'Weather Contingencies'],
        capacity: '100-300 guests',
        priceRange: '$4,000 - $10,000',
        considerations: ['Weather planning', 'Natural lighting', 'Seasonal considerations', 'Backup indoor options']
      }
    ]
  },

  // ===================================================================
  // BEAUTY SALONS: Bridal Preparation and Cultural Beauty Traditions
  // ===================================================================
  
  /**
   * Beauty services in Palestinian weddings extend far beyond cosmetic
   * enhancement. They represent cultural rituals that connect brides to
   * generations of women who have celebrated this same transition, while
   * incorporating modern techniques and personal style preferences.
   * 
   * The beauty preparation process often involves family members and
   * friends, creating bonding experiences that are as important as the
   * final aesthetic results.
   */
  {
    id: 'beauty',
    category: 'Beauty Services',
    description: 'Professional beauty services that combine traditional Palestinian bridal customs with modern styling techniques for your perfect wedding day look.',
    icon: 'spa', // Material Icons reference
    priority: 2,
    budgetPercentage: '5-10%',
    options: [
      {
        id: 'bridal_makeup',
        name: 'Bridal Makeup & Styling',
        description: 'Complete bridal beauty transformation including makeup, hair styling, and coordination with your dress and cultural preferences.',
        features: ['Professional Makeup', 'Hair Styling', 'Consultation', 'Touch-up Kit'],
        duration: '2-4 hours',
        priceRange: '$200 - $600',
        considerations: ['Trial session', 'Photography compatibility', 'Longevity', 'Personal style', 'Cultural preferences']
      },
      {
        id: 'henna_artistry', 
        name: 'Traditional Henna Artistry',
        description: 'Authentic Palestinian henna designs that honor cultural traditions while reflecting personal style and celebration themes.',
        features: ['Traditional Patterns', 'Custom Designs', 'Natural Henna', 'Cultural Significance'],
        duration: '1-3 hours',
        priceRange: '$80 - $250',
        considerations: ['Design complexity', 'Cultural authenticity', 'Timing before wedding', 'Family traditions', 'Pattern significance']
      },
      {
        id: 'bridal_party',
        name: 'Bridal Party Services',
        description: 'Coordinated beauty services for mothers, sisters, and bridesmaids to create harmonious looks that complement the bridal style.',
        features: ['Group Coordination', 'Complementary Styles', 'Family Harmony', 'Efficient Scheduling'],
        duration: '3-6 hours total',
        priceRange: '$300 - $800',
        considerations: ['Group coordination', 'Style harmony', 'Time management', 'Budget allocation', 'Family preferences']
      }
    ]
  },

  // ===================================================================
  // WEDDING PLANNERS: Professional Coordination and Cultural Navigation
  // ===================================================================
  
  /**
   * Palestinian wedding planning involves navigating complex family dynamics,
   * cultural expectations, and logistical challenges that require both
   * professional expertise and cultural sensitivity. Wedding planners serve
   * as cultural ambassadors who ensure traditions are honored while creating
   * smooth, memorable celebrations.
   */
  {
    id: 'planning',
    category: 'Wedding Planning',
    description: 'Professional wedding coordination services that manage logistics while ensuring cultural traditions and family expectations are beautifully honored.',
    icon: 'event_note', // Material Icons reference
    priority: 3,
    budgetPercentage: '10-15%',
    options: [
      {
        id: 'full_planning',
        name: 'Complete Wedding Planning',
        description: 'Comprehensive planning service managing every aspect of your celebration from initial concept through wedding day coordination.',
        features: ['Full Coordination', 'Vendor Management', 'Timeline Planning', 'Day-of Coordination', 'Cultural Guidance'],
        timeline: '6-12 months',
        priceRange: '$2,500 - $5,000',
        considerations: ['Total budget percentage', 'Planning timeline', 'Family involvement level', 'Cultural requirements', 'Vendor relationships']
      },
      {
        id: 'partial_planning',
        name: 'Consultation & Coordination',
        description: 'Focused planning assistance for specific areas like vendor selection, timeline management, or cultural tradition integration.',
        features: ['Specific Area Focus', 'Vendor Recommendations', 'Cultural Consultation', 'Timeline Guidance'],
        timeline: '2-6 months',
        priceRange: '$1,200 - $2,800',
        considerations: ['Specific needs', 'Family capabilities', 'Budget allocation', 'Time constraints', 'Cultural knowledge']
      },
      {
        id: 'day_coordination',
        name: 'Wedding Day Management',
        description: 'Professional day-of coordination ensuring your celebration flows smoothly while you focus on enjoying your special moments.',
        features: ['Day-of Management', 'Vendor Coordination', 'Timeline Execution', 'Problem Resolution'],
        timeline: '1 day + preparation',
        priceRange: '$800 - $1,500',
        considerations: ['Peace of mind', 'Family responsibilities', 'Vendor coordination', 'Cultural protocols', 'Emergency management']
      }
    ]
  },

  // ===================================================================
  // ZAFFA ENTERTAINMENT: Traditional Palestinian Musical Celebration
  // ===================================================================
  
  /**
   * Zaffa represents the joyful heart of Palestinian wedding celebrations,
   * connecting couples to their cultural heritage through music, dance, and
   * community participation. This traditional procession creates unforgettable
   * moments that honor the past while celebrating the future.
   * 
   * The musical choices for Zaffa often reflect family preferences, regional
   * traditions, and the couple's vision for how they want to express their
   * cultural identity within their celebration.
   */
  {
    id: 'entertainment',
    category: 'Traditional Entertainment',
    description: 'Authentic Palestinian musical entertainment that brings cultural heritage and joyful celebration together through traditional Zaffa processions and folk music.',
    icon: 'music_note', // Material Icons reference
    priority: 4,
    budgetPercentage: '8-12%',
    options: [
      {
        id: 'traditional_zaffa',
        name: 'Authentic Zaffa Procession',
        description: 'Traditional Palestinian wedding procession featuring authentic instruments, cultural songs, and ceremonial elements that honor heritage.',
        features: ['Traditional Instruments', 'Cultural Songs', 'Ceremonial Procession', 'Community Participation'],
        duration: '1-2 hours',
        priceRange: '$800 - $1,500',
        considerations: ['Cultural authenticity', 'Venue acoustics', 'Family traditions', 'Community expectations', 'Ceremony integration']
      },
      {
        id: 'folk_music',
        name: 'Palestinian Folk Music Ensemble',
        description: 'Professional folk musicians preserving Palestinian musical heritage through beautiful performances that educate and entertain.',
        features: ['Folk Instruments', 'Heritage Songs', 'Cultural Education', 'Interactive Performance'],
        duration: '2-3 hours',
        priceRange: '$600 - $1,200',
        considerations: ['Cultural education', 'Guest engagement', 'Musical preferences', 'Venue requirements', 'Performance interaction']
      },
      {
        id: 'modern_traditional',
        name: 'Contemporary Palestinian Music',
        description: 'Modern interpretations of Palestinian musical traditions that blend heritage with contemporary arrangements for diverse audiences.',
        features: ['Modern Arrangements', 'Traditional Roots', 'Contemporary Appeal', 'Cross-generational Enjoyment'],
        duration: '2-4 hours',
        priceRange: '$1,000 - $2,000',
        considerations: ['Generational appeal', 'Musical fusion', 'Cultural balance', 'Guest demographics', 'Celebration atmosphere']
      }
    ]
  }
  
];

/**
 * Service Data Architecture and Future Extensions
 * 
 * This service structure supports multiple application features:
 * 
 * 1. **Planning Guidance**: Categories help couples understand decision areas
 * 2. **Budget Allocation**: Budget percentages guide financial planning
 * 3. **Priority Sequencing**: Priority numbers suggest planning timeline order
 * 4. **Educational Content**: Descriptions and considerations provide learning
 * 5. **Vendor Matching**: Service types connect to vendor specializations
 * 
 * The flexible structure allows for future enhancements:
 * - Seasonal service variations and availability
 * - Regional customization for different Palestinian communities  
 * - Integration with vendor portfolios and booking systems
 * - Cultural education modules and tradition explanations
 * - Multi-language support for Arabic service descriptions
 * - Community rating and review integration
 * - Personalized recommendation algorithms based on preferences
 * 
 * Each service category can evolve to include more detailed options,
 * pricing models, and cultural context as the application grows
 * more sophisticated and serves a broader community of users.
 */

export default services;