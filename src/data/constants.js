/**
 * Farha Wedding Planning App - Application Constants
 * 
 * EDUCATIONAL CONCEPT: Why are constants so important in professional software development?
 * 
 * Imagine you're managing a wedding planning business with multiple coordinators working
 * on different celebrations. If each coordinator uses different budget starting points,
 * city lists, or service categories, your business would quickly become chaotic and
 * inconsistent. You'd have couples getting conflicting information, pricing that doesn't
 * align across your team, and confusion about what services you actually provide.
 * 
 * Constants in software development solve exactly this problem. They create "single sources
 * of truth" - authoritative definitions of important values that every part of your
 * application uses consistently. When you need to change a default budget amount or add
 * a new supported city, you modify it in one place and the change automatically applies
 * throughout your entire application.
 * 
 * This approach prevents what developers call "magic numbers" and "hardcoded values" -
 * situations where important configuration appears scattered throughout code in ways that
 * make maintenance difficult and bug-prone. Instead of writing "$5000" in dozens of
 * different files, we define DEFAULT_BUDGET once and reference it everywhere.
 * 
 * Constants also serve as documentation, clearly communicating the designed behavior
 * and supported features of your application. When new developers join your team or
 * when you return to code months later, constants immediately communicate important
 * application parameters without requiring detective work through multiple files.
 * 
 * In wedding planning applications specifically, constants become even more important
 * because they often reflect cultural and business decisions that need consistency
 * across user experiences. Palestinian wedding planning has specific cultural
 * requirements, geographic considerations, and traditional categories that should
 * remain consistent regardless of which screen or component a couple interacts with.
 */

// ===================================================================
// FINANCIAL PLANNING CONSTANTS: Budget and Pricing Foundations
// ===================================================================

/**
 * Default Budget Configuration
 * 
 * EDUCATIONAL CONCEPT: Why do we need default budget values?
 * 
 * Think about how couples approach wedding planning. Some arrive with clear,
 * well-researched budget numbers, while others feel completely overwhelmed
 * and don't know where to start financially. Default budget values serve
 * multiple psychological and practical purposes in your application.
 * 
 * Psychologically, defaults reduce what researchers call "blank page paralysis" -
 * the anxiety people feel when faced with completely empty forms or unlimited
 * options. By providing a reasonable starting point, we help couples begin
 * their financial planning conversation rather than avoiding it entirely.
 * 
 * Practically, default values enable your application to provide meaningful
 * calculations, recommendations, and guidance even before couples have
 * finalized their actual budgets. Budget-based vendor filtering, spending
 * distribution suggestions, and financial planning tools all need baseline
 * numbers to function effectively.
 * 
 * The specific amount reflects research into Palestinian wedding costs while
 * remaining accessible to couples with varying financial situations. It's
 * high enough to enable meaningful celebration planning but not so high
 * as to discourage couples with more modest resources.
 */

/**
 * Default Wedding Budget
 * 
 * This baseline budget reflects typical Palestinian wedding costs while remaining
 * accessible to couples with varying financial situations. The amount enables
 * meaningful vendor recommendations and budget planning tools while serving as
 * a helpful starting point for couples beginning their financial planning process.
 * 
 * Based on Palestinian wedding cost analysis across different cities and
 * celebration styles, this default provides realistic foundation for planning
 * tools while allowing easy adjustment for individual circumstances.
 */
export const DEFAULT_BUDGET = 5000;

/**
 * Budget Percentage Guidelines
 * 
 * These percentages reflect Palestinian wedding planning best practices for
 * allocating celebration budgets across major expense categories. The guidelines
 * help couples understand typical spending distribution while providing flexibility
 * for personal priorities and cultural preferences.
 * 
 * The percentages support budget visualization tools, spending recommendations,
 * and financial planning guidance throughout your application.
 */
export const BUDGET_ALLOCATION_GUIDELINES = {
  HALL: { min: 40, max: 50, typical: 45 },        // Wedding venue and reception space
  BEAUTY: { min: 5, max: 10, typical: 8 },        // Bridal beauty and salon services
  PLANNING: { min: 10, max: 15, typical: 12 },    // Professional planning and coordination
  ENTERTAINMENT: { min: 8, max: 15, typical: 12 }, // Zaffa, music, and cultural entertainment
  PHOTOGRAPHY: { min: 8, max: 12, typical: 10 },   // Wedding documentation and memories
  FLOWERS: { min: 3, max: 8, typical: 5 },        // Decorative elements and bridal bouquet
  ATTIRE: { min: 5, max: 12, typical: 8 }         // Wedding dress and formal attire
};

/**
 * Financial Planning Thresholds
 * 
 * These values support financial guidance features throughout your application,
 * helping couples understand when they might need budget adjustments or additional
 * planning support based on their spending patterns and financial goals.
 */
export const BUDGET_THRESHOLDS = {
  OVER_BUDGET_WARNING: 1.1,      // Show warnings when spending exceeds 110% of budget
  CRITICAL_OVERSPEND: 1.25,      // Critical alerts when spending exceeds 125% of budget
  MINIMUM_EMERGENCY_FUND: 0.15   // Recommend keeping 15% budget buffer for unexpected costs
};

// ===================================================================
// GEOGRAPHIC AND CULTURAL CONFIGURATION: Palestinian Wedding Locations
// ===================================================================

/**
 * Supported Palestinian Cities
 * 
 * EDUCATIONAL CONCEPT: Why is geographic data so important in wedding planning apps?
 * 
 * Location affects every aspect of Palestinian wedding planning in ways that go
 * far beyond simple logistics. Each Palestinian city has its own vendor ecosystem,
 * cultural variations, venue types, and community expectations that influence
 * celebration planning decisions.
 * 
 * Jerusalem weddings might emphasize historical and religious significance with
 * venues that reflect the city's cultural importance. Bethlehem celebrations
 * often incorporate Christian Palestinian traditions alongside general cultural
 * elements. Hebron weddings might feature specific regional music, food, or
 * ceremonial traditions that reflect local cultural heritage.
 * 
 * From a practical standpoint, vendors typically serve specific geographic areas
 * based on travel logistics, local relationships, and regional expertise. A
 * wedding planner based in Bethlehem might not be the best choice for a Jerusalem
 * celebration due to venue familiarity, vendor networks, and logistical complexity.
 * 
 * This geographic configuration enables location-based vendor filtering, culturally
 * appropriate recommendations, and logistical planning that reflects the real-world
 * constraints and opportunities of Palestinian wedding planning.
 * 
 * The specific cities represent major Palestinian population centers where wedding
 * celebrations commonly occur and where vendor services are readily available.
 * This list can expand as your application grows to serve additional communities.
 */

/**
 * Palestinian Wedding Destination Cities
 * 
 * These cities represent the primary Palestinian locations where wedding celebrations
 * commonly occur, each with distinct vendor ecosystems, cultural characteristics,
 * and venue options that influence planning decisions and recommendations.
 * 
 * The geographic coverage ensures couples can find relevant vendors and culturally
 * appropriate services regardless of where they choose to celebrate their wedding
 * within Palestinian communities.
 */
export const SUPPORTED_CITIES = [
  'Jerusalem',    // Historical and religious significance, diverse venue options
  'Al-Eizariya',  // Traditional Palestinian community with cultural venues
  'Al-Ram',       // Growing Palestinian city with modern wedding facilities
  'Hebron',       // Ancient Palestinian city with traditional celebration spaces
  'Bethlehem',    // Christian Palestinian heritage and cultural venues
  'Beit Jala'     // Historic Palestinian town with community celebration traditions
];

/**
 * City-Specific Configuration
 * 
 * This expanded configuration supports future features that provide city-specific
 * recommendations, cultural guidance, and vendor filtering based on detailed
 * geographic and cultural knowledge of Palestinian wedding planning in different
 * locations.
 */
export const CITY_DETAILS = {
  'Jerusalem': {
    region: 'Central Palestine',
    culturalFocus: ['Historical Significance', 'Religious Heritage', 'Urban Celebrations'],
    venueTypes: ['Historic Halls', 'Religious Centers', 'Cultural Venues'],
    averageBudget: { min: 4000, max: 8000, typical: 6000 }
  },
  'Al-Eizariya': {
    region: 'Jerusalem District', 
    culturalFocus: ['Traditional Community', 'Family-Centered Celebrations'],
    venueTypes: ['Community Halls', 'Family Centers', 'Traditional Venues'],
    averageBudget: { min: 3500, max: 6500, typical: 5000 }
  },
  'Al-Ram': {
    region: 'Jerusalem District',
    culturalFocus: ['Modern Palestinian Community', 'Contemporary Celebrations'],
    venueTypes: ['Modern Event Halls', 'Community Centers'],
    averageBudget: { min: 3800, max: 7000, typical: 5200 }
  },
  'Hebron': {
    region: 'Southern Palestine',
    culturalFocus: ['Ancient Heritage', 'Traditional Music', 'Regional Customs'],
    venueTypes: ['Traditional Halls', 'Heritage Centers', 'Community Venues'],
    averageBudget: { min: 3200, max: 6000, typical: 4500 }
  },
  'Bethlehem': {
    region: 'Central Palestine',
    culturalFocus: ['Christian Heritage', 'Cultural Tourism', 'Traditional Celebrations'],
    venueTypes: ['Heritage Venues', 'Cultural Centers', 'Traditional Halls'],
    averageBudget: { min: 3500, max: 6500, typical: 5000 }
  },
  'Beit Jala': {
    region: 'Bethlehem District',
    culturalFocus: ['Historic Community', 'Traditional Celebrations', 'Family Heritage'],
    venueTypes: ['Community Halls', 'Traditional Venues', 'Family Centers'],
    averageBudget: { min: 3000, max: 5500, typical: 4200 }
  }
};

// ===================================================================
// WEDDING STYLE AND CULTURAL CONFIGURATION: Celebration Types
// ===================================================================

/**
 * Palestinian Wedding Types
 * 
 * EDUCATIONAL CONCEPT: Why do wedding "types" matter in Palestinian culture?
 * 
 * The distinction between "Mixed" and "Non-Mixed" weddings reflects important
 * cultural and religious considerations within Palestinian communities that
 * affect every aspect of celebration planning from venue selection to
 * entertainment choices to guest coordination.
 * 
 * Non-Mixed celebrations typically feature separate spaces or timing for male
 * and female guests, honoring traditional cultural and religious practices
 * while creating comfortable celebration environments for families with
 * conservative values. This style often influences venue requirements,
 * entertainment selections, and even photography considerations.
 * 
 * Mixed celebrations bring together guests of all genders in shared celebration
 * spaces, often reflecting more contemporary Palestinian family preferences
 * or specific religious interpretations. These celebrations might feature
 * different entertainment options, venue layouts, and cultural traditions.
 * 
 * Understanding these preferences helps your application provide appropriate
 * vendor recommendations, venue suggestions, and cultural guidance that
 * respects family values while supporting successful celebration planning.
 * 
 * This configuration enables intelligent filtering and recommendations that
 * ensure couples receive culturally appropriate suggestions based on their
 * specific celebration preferences and family expectations.
 */

/**
 * Wedding Celebration Styles
 * 
 * These categories reflect the primary organizational approaches to Palestinian
 * wedding celebrations, each requiring different vendor capabilities, venue
 * configurations, and cultural considerations for successful planning.
 * 
 * The distinction enables appropriate vendor matching, venue recommendations,
 * and cultural guidance that respects family preferences and religious
 * considerations while supporting beautiful, meaningful celebrations.
 */
export const WEDDING_TYPES = [
  'Mixed',      // Combined gender celebration with shared spaces and activities
  'Non-Mixed'   // Separate or sequential celebration accommodating traditional preferences
];

/**
 * Wedding Type Specifications
 * 
 * Detailed configuration supporting culturally sensitive recommendations and
 * planning guidance based on specific celebration style preferences and
 * requirements within Palestinian wedding traditions.
 */
export const WEDDING_TYPE_DETAILS = {
  'Mixed': {
    description: 'Combined celebration bringing together all guests in shared festivities',
    venueRequirements: ['Single main celebration space', 'Shared dining areas', 'Combined entertainment zones'],
    culturalConsiderations: ['Contemporary Palestinian celebration style', 'Inclusive family participation'],
    entertainmentOptions: ['Mixed Dabke dancing', 'Shared Zaffa procession', 'Community music performances'],
    planningFocus: ['Unified celebration timeline', 'Inclusive entertainment', 'Shared cultural traditions']
  },
  'Non-Mixed': {
    description: 'Traditional celebration style honoring cultural and religious preferences for separate celebration spaces',
    venueRequirements: ['Separate celebration spaces', 'Independent dining areas', 'Flexible timing coordination'],
    culturalConsiderations: ['Traditional Palestinian celebration style', 'Religious observance accommodation'],
    entertainmentOptions: ['Gender-specific entertainment', 'Separate musical performances', 'Traditional celebration protocols'],
    planningFocus: ['Coordinated separate celebrations', 'Cultural tradition emphasis', 'Family comfort prioritization']
  }
};

// ===================================================================
// SERVICE AND VENDOR CONFIGURATION: Planning Categories
// ===================================================================

/**
 * Wedding Service Categories
 * 
 * These categories organize Palestinian wedding planning decisions into logical
 * groups that reflect how couples naturally think about celebration preparation.
 * The consistent categorization enables reliable vendor filtering, budget
 * allocation, and planning guidance throughout your application.
 */
export const SERVICE_CATEGORIES = [
  'hall',       // Wedding venues and reception spaces
  'salon',      // Beauty services and bridal preparation
  'planner',    // Professional coordination and cultural guidance
  'zaffa'       // Traditional entertainment and musical celebration
];

/**
 * Service Priority Order
 * 
 * The typical sequence for Palestinian wedding planning decisions, supporting
 * planning guidance and recommendation timing that reflects real-world
 * wedding coordination best practices and vendor availability considerations.
 */
export const PLANNING_SEQUENCE = {
  PRIMARY: ['hall'],                    // Foundation decisions that affect all other choices
  SECONDARY: ['planner', 'salon'],      // Important services that require advance booking
  TERTIARY: ['zaffa'],                  // Entertainment and enhancement services
  FLEXIBLE: []                          // Services that can be planned at various timeline points
};

// ===================================================================
// APPLICATION BEHAVIOR AND USER EXPERIENCE CONFIGURATION
// ===================================================================

/**
 * User Interface Constants
 * 
 * These values ensure consistent user experience across your application while
 * supporting accessibility and professional presentation standards that make
 * wedding planning feel sophisticated and trustworthy.
 */
export const UI_CONSTANTS = {
  MINIMUM_TOUCH_TARGET: 44,           // Pixels - ensures comfortable mobile interaction
  DEFAULT_ANIMATION_DURATION: 300,    // Milliseconds - smooth but responsive transitions
  CARD_BORDER_RADIUS: 12,             // Pixels - consistent visual styling
  BUTTON_BORDER_RADIUS: 8,            // Pixels - professional button appearance
  DEFAULT_MARGIN: 16,                 // Pixels - consistent spacing throughout app
  SECTION_SPACING: 24                 // Pixels - clear section separation
};

/**
 * Data Validation Constants
 * 
 * Validation rules that ensure data quality and user experience consistency
 * while preventing common input errors that could disrupt wedding planning
 * workflows or create confusion during vendor coordination.
 */
export const VALIDATION_RULES = {
  MIN_BUDGET: 500,                    // Minimum realistic wedding budget
  MAX_BUDGET: 50000,                  // Maximum budget for validation and interface design
  MIN_GUEST_COUNT: 10,                // Minimum guest count for venue recommendations
  MAX_GUEST_COUNT: 1000,              // Maximum guest count for practical planning
  VENDOR_NAME_MAX_LENGTH: 100,        // Character limit for vendor names
  DESCRIPTION_MAX_LENGTH: 500         // Character limit for service descriptions
};

/**
 * Application Feature Flags
 * 
 * Configuration switches that enable controlled feature rollouts and cultural
 * customization options as your Palestinian wedding planning application grows
 * and serves diverse community needs.
 */
export const FEATURE_FLAGS = {
  ENABLE_HENNA_NIGHT_PLANNING: true,  // Palestinian cultural tradition support
  ENABLE_DABKE_COORDINATION: true,    // Traditional dance planning features
  ENABLE_ARABIC_INTERFACE: false,     // Future Arabic language support
  ENABLE_BUDGET_SHARING: true,        // Family budget collaboration features
  ENABLE_VENDOR_RATINGS: true,        // Community review and rating system
  ENABLE_CULTURAL_EDUCATION: true     // Palestinian tradition learning modules
};

/**
 * Constants Architecture and Future Expansion
 * 
 * This constants file demonstrates several important software development principles:
 * 
 * 1. **Single Source of Truth**: All shared values defined in one authoritative location
 * 2. **Configuration Management**: Easy adjustment of application behavior without code changes
 * 3. **Cultural Sensitivity**: Values that reflect Palestinian wedding planning realities
 * 4. **Maintainability**: Changes propagate automatically throughout the application
 * 5. **Documentation**: Constants serve as living documentation of application capabilities
 * 
 * The structure supports future expansion including:
 * - Regional customization for different Palestinian communities
 * - Multi-language support with culturally appropriate defaults
 * - Advanced vendor filtering based on cultural specializations
 * - Dynamic pricing and budget recommendations based on location and preferences
 * - Integration with Palestinian cultural organizations and community resources
 * - Seasonal celebration variations and holiday coordination
 * 
 * As your application grows, this constants file becomes increasingly valuable
 * for managing complexity while maintaining consistency across user experiences.
 * The cultural specificity ensures your app remains authentically Palestinian
 * while serving contemporary wedding planning needs effectively.
 */

// Export all constants as named exports for flexible importing
export {
  DEFAULT_BUDGET,
  BUDGET_ALLOCATION_GUIDELINES,
  BUDGET_THRESHOLDS,
  SUPPORTED_CITIES,
  CITY_DETAILS,
  WEDDING_TYPES,
  WEDDING_TYPE_DETAILS,
  SERVICE_CATEGORIES,
  PLANNING_SEQUENCE,
  UI_CONSTANTS,
  VALIDATION_RULES,
  FEATURE_FLAGS
};