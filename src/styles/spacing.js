/**
 * Farha Wedding Planning App - Spacing System
 * 
 * EDUCATIONAL CONCEPT: Why does spacing profoundly affect wedding planning user experience?
 * 
 * Imagine walking through two different wedding venues. In the first, furniture is
 * crammed together with no breathing room - tables touching each other, decorations
 * crowding every surface, guests bumping into obstacles while trying to move around.
 * You feel cramped, anxious, and overwhelmed by the visual chaos. In the second venue,
 * elements are thoughtfully spaced - comfortable pathways between tables, elegant
 * breathing room around decorations, clear sight lines that let you appreciate the
 * beauty without feeling crowded. You immediately feel calm, organized, and confident
 * about the venue's professionalism.
 * 
 * Spacing systems in digital interfaces create exactly these same psychological effects.
 * When couples are planning weddings through your application, they're processing
 * complex information about vendors, budgets, timelines, and cultural traditions.
 * Thoughtful spacing transforms overwhelming information density into comfortable,
 * processable experiences that support confident decision-making rather than creating
 * additional stress during already emotionally significant planning processes.
 * 
 * Spacing affects user psychology through several important mechanisms:
 * 
 * 1. **Cognitive Load Reduction**: Proper spacing prevents visual overwhelm
 * 2. **Information Organization**: Space creates logical groupings and relationships
 * 3. **Professional Credibility**: Organized spacing builds trust in your service
 * 4. **Emotional Comfort**: Breathing room reduces anxiety during important decisions
 * 5. **Cultural Appropriateness**: Elegant spacing honors celebration contexts
 * 6. **Accessibility**: Adequate spacing supports users with different interaction needs
 * 
 * Wedding planning applications require particularly thoughtful spacing because couples
 * are making emotionally significant decisions about one of the most important days
 * of their lives. The interface needs to feel organized and supportive rather than
 * chaotic or overwhelming, helping couples focus on their celebration vision rather
 * than fighting with confusing or cramped interface layouts.
 * 
 * This spacing system creates consistent spatial relationships throughout your
 * Palestinian wedding planning application, ensuring every screen feels organized,
 * professional, and supportive of confident celebration planning decisions.
 */

/**
 * Spacing Scale Philosophy: Building Harmonious Spatial Relationships
 * 
 * EDUCATIONAL CONCEPT: How do spacing scales create visual harmony and usability?
 * 
 * Think about how musical scales create pleasing harmonic relationships between
 * different notes. Musicians don't choose random frequencies - they use established
 * scales where each note relates mathematically to others, creating combinations
 * that feel naturally harmonious to human perception. Spacing scales work on
 * similar principles, creating mathematical relationships between different spacing
 * values that feel visually harmonious and professionally organized.
 * 
 * The specific spacing scale chosen uses multiples of 4 pixels, which provides
 * several important advantages for wedding planning application design. Four-pixel
 * increments create enough variety for different spacing needs while maintaining
 * mathematical relationships that feel harmonious to users. The scale also aligns
 * with common screen densities and touch target requirements for mobile devices
 * where couples will frequently access wedding planning tools.
 * 
 * This mathematical approach prevents the visual chaos that occurs when developers
 * choose random spacing values throughout an application. Instead of some elements
 * having 7 pixels of space, others having 13 pixels, and still others having 23
 * pixels (which creates visual discord), every spacing choice relates harmoniously
 * to the established scale that feels organized and professional.
 */

/**
 * Extra Small Spacing - Subtle Separation and Fine Detail Organization
 * 
 * The smallest spacing increment for separating closely related elements that need
 * distinction without creating significant visual gaps. This spacing handles details
 * like icon-to-text relationships, form field internal spacing, and subtle element
 * separation that maintains visual connection while providing necessary organization.
 * 
 * Usage: Icon spacing, form field padding, inline element separation, button internal
 * spacing, and any elements requiring minimal separation while maintaining visual
 * connection and relationship clarity.
 * 
 * Psychology: Extra small spacing feels intimate and connected, keeping related
 * elements grouped while providing just enough separation to prevent visual chaos
 * or confusion during detailed information processing.
 */
export const xs = 4;

/**
 * Small Spacing - Related Element Separation and Comfortable Organization
 * 
 * Comfortable spacing for elements that are related but need clear distinction,
 * such as different pieces of information within service cards, form field spacing,
 * or related interface elements that benefit from breathing room without creating
 * significant visual gaps that break content relationships.
 * 
 * Usage: Card internal spacing, form field separation, related button spacing,
 * list item padding, and elements requiring clear organization while maintaining
 * visual relationship and content grouping.
 * 
 * Psychology: Small spacing creates comfortable organization that feels neat and
 * professional while maintaining content relationships that support efficient
 * information processing during wedding planning decision-making.
 */
export const sm = 8;

/**
 * Medium Spacing - Standard Element Separation and Content Organization
 * 
 * The foundational spacing for most interface elements, providing comfortable
 * separation that creates clear organization without feeling sparse or cramped.
 * This spacing handles the majority of interface relationships in wedding planning
 * applications, creating consistent rhythm and professional organization throughout
 * user interactions.
 * 
 * Usage: Card margins, section spacing, button spacing, content area padding,
 * general element separation, and the majority of interface spacing needs requiring
 * clear organization and professional presentation.
 * 
 * Psychology: Medium spacing feels balanced and professional, creating organized
 * interfaces that support confident navigation and decision-making without feeling
 * cramped or overwhelming during complex wedding planning processes.
 */
export const md = 16;

/**
 * Large Spacing - Distinct Section Separation and Major Content Organization
 * 
 * Substantial spacing for separating major content areas, distinct sections, or
 * elements that need significant visual separation while remaining part of the
 * same interface. This spacing creates clear content boundaries that help couples
 * process different types of wedding planning information without confusion.
 * 
 * Usage: Section separation, major content area spacing, screen padding, distinct
 * content group separation, and interface elements requiring significant visual
 * distinction while maintaining overall interface cohesion.
 * 
 * Psychology: Large spacing creates clear mental boundaries between different
 * types of content, reducing cognitive load during complex information processing
 * and supporting organized thinking during wedding planning decision sequences.
 */
export const lg = 32;

/**
 * Extra Large Spacing - Major Layout Separation and Screen Organization
 * 
 * Maximum spacing reserved for major layout elements, screen boundaries, and
 * significant content separation that creates distinct visual areas within
 * wedding planning interfaces. This spacing ensures comfortable interaction
 * while maintaining professional presentation appropriate for important life
 * planning applications.
 * 
 * Usage: Screen padding, major layout separation, distinct interface area
 * boundaries, modal spacing, and elements requiring maximum visual separation
 * while maintaining overall interface organization and user navigation clarity.
 * 
 * Psychology: Extra large spacing creates calm, organized feeling that reduces
 * anxiety during important decision-making by providing visual breathing room
 * that supports confident wedding planning without feeling overwhelming or chaotic.
 */
export const xl = 48;

/**
 * Contextual Spacing Applications: Specialized Spacing for Wedding Planning Contexts
 * 
 * EDUCATIONAL CONCEPT: Why do different interface contexts need specialized spacing?
 * 
 * Think about how different areas of a wedding venue need different spacing approaches.
 * The dance floor needs wide open space for movement, while the dining area needs
 * intimate spacing that encourages conversation, and the display areas need precise
 * spacing that showcases decorations without crowding. Different parts of your
 * wedding planning application need similar contextual spacing approaches.
 * 
 * Service browsing interfaces need spacing that supports quick comparison scanning,
 * while detailed service information needs spacing that encourages careful reading.
 * Budget tracking interfaces need spacing that creates clear financial organization,
 * while cultural tradition explanations need spacing that feels educational and
 * engaging rather than dense or overwhelming.
 * 
 * These specialized spacing applications ensure your Palestinian wedding planning
 * application provides optimal user experiences across different planning contexts
 * while maintaining overall consistency and professional presentation.
 */

/**
 * Card and Container Spacing
 * 
 * Specialized spacing values for card-based interfaces where couples browse vendors,
 * compare services, and review planning information. These values create comfortable
 * information density that supports decision-making without overwhelming users with
 * too much information presented too closely together.
 */
export const cardSpacing = {
  internal: sm,        // Spacing within cards for comfortable information organization
  external: md,        // Spacing between cards for clear separation and easy scanning  
  padding: md,         // Internal card padding for content breathing room
  margin: sm           // Card margin for layout organization and visual separation
};

/**
 * Form and Input Spacing
 * 
 * Optimized spacing for wedding planning forms where couples enter important
 * information about their celebration preferences, budget details, and vendor
 * requirements. These values create comfortable form experiences that encourage
 * completion while maintaining professional presentation.
 */
export const formSpacing = {
  fieldSeparation: md,  // Space between form fields for clear organization
  labelSpacing: xs,     // Space between labels and inputs for visual connection
  groupSeparation: lg,  // Space between form sections for logical organization
  buttonSpacing: md     // Space around form buttons for clear action identification
};

/**
 * Navigation and Interface Spacing
 * 
 * Specialized spacing for navigation elements, buttons, and interactive components
 * that couples use to move through different areas of wedding planning. These
 * values ensure comfortable touch targets and clear interactive element identification
 * across different device sizes and interaction contexts.
 */
export const navigationSpacing = {
  tabSpacing: md,       // Space between navigation tabs for comfortable touch targets
  buttonSpacing: sm,    // Space between related buttons for clear distinction
  iconSpacing: xs,      // Space between icons and text for visual connection
  menuSpacing: sm       // Space between menu items for organized presentation
};

/**
 * Content Area Spacing
 * 
 * Spacing values for major content areas where couples read service descriptions,
 * cultural tradition explanations, and detailed wedding planning information.
 * These values create comfortable reading experiences that support information
 * processing without feeling cramped or overwhelming.
 */
export const contentSpacing = {
  sectionSpacing: lg,    // Space between major content sections for clear organization
  paragraphSpacing: sm,  // Space between paragraphs for comfortable reading flow
  headingSpacing: md,    // Space around headings for clear information hierarchy
  listSpacing: xs        // Space between list items for organized presentation
};

/**
 * Mobile-Specific Spacing Considerations
 * 
 * EDUCATIONAL CONCEPT: Why does mobile spacing require special consideration?
 * 
 * Think about the difference between organizing items on a large dining table versus
 * organizing the same items in a small jewelry box. The same organizational principles
 * apply, but the specific spacing needs to adapt to the available space while
 * maintaining functionality and aesthetic appeal. Mobile devices present similar
 * challenges where wedding planning information needs careful spatial organization
 * within limited screen real estate.
 * 
 * Palestinian couples will frequently access your wedding planning application on
 * mobile devices while visiting venues, meeting with vendors, or discussing plans
 * with family members. The spacing system needs to ensure comfortable interaction
 * and clear information organization even on small screens where every pixel matters
 * for usability and professional presentation.
 */

/**
 * Mobile Spacing Adjustments
 * 
 * Specialized spacing values optimized for mobile wedding planning interactions,
 * ensuring comfortable touch targets and clear information organization within
 * limited screen space while maintaining professional presentation and usability.
 */
export const mobileSpacing = {
  touchTarget: lg,      // Minimum comfortable touch target spacing for mobile interaction
  screenPadding: md,    // Screen edge padding for comfortable content presentation
  stackSpacing: sm,     // Vertical spacing for stacked mobile content organization
  compactSpacing: xs    // Reduced spacing for information-dense mobile interfaces
};

/**
 * Accessibility Spacing Enhancements
 * 
 * Enhanced spacing values that support users with different interaction needs,
 * visual differences, or motor control considerations that might affect their
 * ability to navigate wedding planning interfaces comfortably and successfully.
 * These values ensure your application serves all Palestinian couples regardless
 * of their individual accessibility needs.
 */
export const accessibilitySpacing = {
  enhancedTouch: xl,    // Extra generous touch targets for users with motor differences
  visualSeparation: lg, // Enhanced visual separation for users with vision differences  
  focusSpacing: sm,     // Clear focus indicator spacing for keyboard navigation users
  largeTextSpacing: md  // Appropriate spacing for users requiring larger text sizes
};

/**
 * Cultural and Celebration Context Spacing
 * 
 * EDUCATIONAL CONCEPT: How does cultural context influence spacing design decisions?
 * 
 * Different cultures have varying preferences for visual density and spatial
 * organization that reflect cultural values about hierarchy, relationships, and
 * aesthetic preferences. Palestinian cultural contexts often value family
 * connectedness and community relationships, which can influence preferences
 * for spacing that feels warm and connected rather than sparse and impersonal.
 * 
 * Wedding planning applications need to balance professional organization with
 * cultural warmth, creating spacing that feels appropriate for celebration
 * planning while honoring Palestinian cultural values about family involvement,
 * community connection, and cultural tradition preservation.
 */

/**
 * Cultural Context Spacing
 * 
 * Spacing values that honor Palestinian cultural preferences for visual organization
 * while maintaining professional presentation appropriate for wedding planning
 * decision-making and family collaboration throughout the celebration planning process.
 */
export const culturalSpacing = {
  familyContent: sm,     // Closer spacing for family-related content that feels connected
  traditionSpacing: md,  // Appropriate spacing for cultural tradition explanations
  communitySpacing: sm,  // Connected spacing for community-oriented features
  celebrationSpacing: lg // Generous spacing for celebration-focused content areas
};

/**
 * Spacing System Architecture and Implementation Guidelines
 * 
 * This spacing system demonstrates several important design principles that create
 * successful Palestinian wedding planning applications:
 * 
 * 1. **Mathematical Harmony**: Spacing values relate proportionally for visual cohesion
 * 2. **Contextual Appropriateness**: Different contexts receive appropriate spacing treatment
 * 3. **Cultural Sensitivity**: Spacing choices honor Palestinian cultural preferences
 * 4. **Accessibility Support**: Enhanced spacing options serve all users effectively
 * 5. **Mobile Optimization**: Spacing adapts appropriately for different screen sizes
 * 6. **Professional Presentation**: Organized spacing builds trust during important planning
 * 
 * Implementation guidelines for maintaining consistency across your development team:
 * 
 * - Always use defined spacing values rather than arbitrary pixel measurements
 * - Apply contextual spacing consistently within similar interface areas
 * - Test spacing effectiveness across different devices and screen sizes regularly
 * - Consider accessibility needs when choosing spacing for interactive elements
 * - Maintain cultural appropriateness while ensuring professional presentation
 * - Document spacing decisions to support future development and design consistency
 * 
 * Future expansion possibilities for enhanced Palestinian wedding planning support:
 * 
 * - Regional spacing variations for different Palestinian community preferences
 * - Seasonal spacing adjustments for different celebration periods and contexts
 * - Advanced accessibility modes with enhanced spacing for users with specific needs
 * - Integration with Palestinian cultural design patterns and traditional layouts
 * - Dynamic spacing adjustments based on user preferences and cultural backgrounds
 * - Responsive spacing that adapts intelligently to different devices and orientations
 * 
 * The spacing foundation you've established creates the invisible structure that
 * makes your Palestinian wedding planning application feel organized, professional,
 * and culturally appropriate for couples planning the most important celebration
 * of their lives together. Every spatial relationship contributes to user confidence
 * and successful wedding planning outcomes.
 */

// Export individual spacing values for direct usage
export {
  xs,
  sm, 
  md,
  lg,
  xl
};

// Export organized spacing groups for contextual usage
export const spacing = {
  xs,
  sm,
  md,
  lg,
  xl,
  card: cardSpacing,
  form: formSpacing,
  navigation: navigationSpacing,
  content: contentSpacing,
  mobile: mobileSpacing,
  accessibility: accessibilitySpacing,
  cultural: culturalSpacing
};

// Export as default for convenient importing
export default spacing;