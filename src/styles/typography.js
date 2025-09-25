/**
 * Farha Wedding Planning App - Typography System
 * 
 * EDUCATIONAL CONCEPT: Why does typography profoundly impact wedding planning user experience?
 * 
 * Imagine reading wedding planning information in two different contexts. First, picture
 * text that uses random font sizes - some vendor names tiny and hard to read, some
 * prices enormous and overwhelming, descriptions in fonts that feel cold and
 * impersonal. You'd feel confused about what information matters most and probably
 * doubt the professionalism of the service. Now imagine the same information presented
 * with carefully chosen typography - service names clearly prominent but approachable,
 * prices readable and appropriately sized, descriptions in fonts that feel warm and
 * trustworthy. You'd immediately feel more confident about using the service for
 * something as important as wedding planning.
 * 
 * Typography systems create these profound differences in user experience through
 * several psychological and practical mechanisms:
 * 
 * 1. **Information Hierarchy**: Font sizes guide attention to most important details
 * 2. **Emotional Tone**: Font choices communicate personality and trustworthiness
 * 3. **Reading Comfort**: Appropriate sizing reduces cognitive load during complex planning
 * 4. **Professional Credibility**: Consistent typography builds confidence in your service
 * 5. **Cultural Appropriateness**: Font selections honor celebration contexts
 * 6. **Accessibility**: Size and weight choices ensure readability for all users
 * 
 * Wedding planning applications carry additional typography considerations because
 * couples are processing emotionally significant information about one of the most
 * important days of their lives. The text needs to feel supportive rather than
 * overwhelming, professional rather than casual, celebratory rather than clinical.
 * 
 * This typography system creates consistent text presentation that supports confident
 * decision-making while honoring the celebratory, culturally sensitive context of
 * Palestinian wedding planning. Every font choice reflects careful consideration
 * of how text appearance affects user psychology during important life planning.
 */

/**
 * Font Size Hierarchy: Creating Clear Information Organization
 * 
 * EDUCATIONAL CONCEPT: How do font sizes guide user attention and understanding?
 * 
 * Think about how newspapers use different text sizes to help readers quickly identify
 * headlines, subheadings, body text, and supporting information. Your eyes automatically
 * go to the largest text first, then work down through decreasing sizes to build
 * complete understanding. This visual hierarchy happens so naturally that most people
 * don't consciously notice it, but without it, reading becomes exhausting and confusing.
 * 
 * Wedding planning involves particularly complex information where couples need to
 * quickly identify service names, prices, locations, and descriptions across dozens
 * of potential vendors. Font size hierarchy transforms overwhelming information
 * density into scannable, processable content that supports efficient comparison
 * and confident decision-making.
 * 
 * The specific sizes chosen reflect mobile-first design principles where text must
 * remain readable on small screens while scaling appropriately for larger displays.
 * Each size serves distinct purposes in the information hierarchy that couples
 * navigate during their planning journey.
 */

/**
 * Small Text Size - Supporting Information and Details
 * 
 * The smallest readable size for mobile devices, used for supporting information
 * that provides context without competing with primary content for attention.
 * This size handles additional details, fine print, helper text, and secondary
 * information that enriches understanding without overwhelming primary decisions.
 * 
 * Usage: Helper text, additional details, metadata, secondary labels, fine print,
 * and any supporting information that provides context rather than primary content.
 * 
 * Psychology: Small text feels unobtrusive and optional, allowing users to access
 * detailed information when needed without creating visual clutter that interferes
 * with main decision-making processes.
 */
export const small = 12;

/**
 * Medium Text Size - Primary Content and Readable Body Text
 * 
 * The foundational text size for most application content, chosen specifically
 * for optimal readability on mobile devices while remaining comfortable for
 * extended reading sessions. This size handles service descriptions, explanations,
 * and most body content that couples read during planning processes.
 * 
 * Usage: Body text, descriptions, form labels, general content, explanations,
 * and any text requiring comfortable extended reading without eye strain.
 * 
 * Psychology: Medium text feels approachable and readable, creating comfort for
 * processing complex wedding planning information without feeling overwhelming
 * or intimidating during important decision-making moments.
 */
export const medium = 16;

/**
 * Large Text Size - Important Information and Prominent Labels
 * 
 * Larger size that draws attention to important information like service names,
 * prices, and key planning details. This size creates clear hierarchy that helps
 * couples quickly identify essential information during vendor comparison and
 * selection processes without overwhelming the overall interface design.
 * 
 * Usage: Service names, prices, important labels, section headings, prominent
 * information, and any content requiring immediate attention and recognition.
 * 
 * Psychology: Large text communicates importance and creates confident recognition
 * of key information, supporting quick decision-making during vendor comparison
 * and celebration planning processes.
 */
export const large = 20;

/**
 * Title Text Size - Headlines and Major Section Identification
 * 
 * The largest size reserved for screen titles, major headings, and primary
 * navigation elements that establish context and guide users through different
 * areas of wedding planning. This size creates strong visual impact while
 * maintaining readability and professional presentation appropriate for
 * celebration planning contexts.
 * 
 * Usage: Screen titles, main headings, navigation labels, major section
 * identifiers, and primary interface elements requiring maximum prominence
 * and immediate recognition.
 * 
 * Psychology: Title text creates authority and clear navigation guidance,
 * helping couples feel oriented and confident about their location within
 * the wedding planning process while maintaining celebratory appropriate tone.
 */
export const title = 28;

/**
 * Font Weight System: Adding Emphasis and Creating Visual Interest
 * 
 * EDUCATIONAL CONCEPT: How do font weights support information communication?
 * 
 * Font weight serves similar functions to vocal emphasis in conversation. When
 * you want to emphasize something important, you naturally change your vocal
 * tone to draw attention. Font weights create the same emphasis effects in
 * written communication - regular weight feels conversational and approachable,
 * semi-bold adds gentle emphasis, and bold creates strong attention-grabbing
 * impact for the most important information.
 * 
 * Wedding planning applications benefit particularly from thoughtful font weight
 * usage because couples are processing multiple types of information with different
 * levels of importance. Service names need stronger emphasis than descriptions,
 * prices require attention but shouldn't overwhelm other details, and action
 * buttons need clear visual prominence that encourages confident interaction.
 * 
 * The three-tier weight system provides sufficient variety for creating clear
 * information hierarchy without overwhelming users with too many visual variations
 * that could create confusion rather than clarity.
 */

/**
 * Regular Font Weight - Default Readable Text
 * 
 * The standard weight for most body text and descriptions, chosen for optimal
 * readability and comfortable extended reading. Regular weight feels natural
 * and unobtrusive, allowing content to communicate effectively without drawing
 * attention to the typography itself rather than the information it presents.
 * 
 * Usage: Body text, descriptions, explanations, general content, form input text,
 * and any text where readability and comfort take priority over visual emphasis.
 * 
 * Psychology: Regular weight feels conversational and approachable, creating
 * comfortable reading experiences that support processing complex wedding
 * planning information without additional visual stress or distraction.
 */
export const regular = '400';

/**
 * Semi-Bold Font Weight - Gentle Emphasis and Clear Labels
 * 
 * Moderate emphasis that draws attention without overwhelming surrounding content.
 * Semi-bold creates clear distinction for labels, important details, and
 * information requiring notice while maintaining readability and professional
 * presentation appropriate for wedding planning contexts.
 * 
 * Usage: Labels, important details, section subheadings, emphasized information,
 * form field labels, and content requiring attention without overwhelming
 * visual impact.
 * 
 * Psychology: Semi-bold feels confident and clear without being aggressive,
 * providing appropriate emphasis that guides attention during wedding planning
 * decision-making while maintaining supportive rather than demanding tone.
 */
export const semiBold = '600';

/**
 * Bold Font Weight - Strong Emphasis and Primary Information
 * 
 * Maximum emphasis reserved for the most important information like service names,
 * prices, headings, and action button text. Bold weight creates immediate attention
 * and clear hierarchy while maintaining readability and professional appearance
 * appropriate for significant life planning decisions.
 * 
 * Usage: Service names, prices, headings, button text, primary labels, important
 * notifications, and any information requiring immediate attention and recognition.
 * 
 * Psychology: Bold weight communicates authority and importance, creating confidence
 * in key information while supporting quick recognition and decision-making during
 * wedding planning processes without feeling overwhelming or aggressive.
 */
export const bold = '700';

/**
 * Font Family System: Establishing Personality and Readability
 * 
 * EDUCATIONAL CONCEPT: Why does font family choice matter for wedding applications?
 * 
 * Font family serves like the "voice" of your application - it communicates personality,
 * professionalism, and cultural appropriateness before users even read the words.
 * Think about the difference between reading wedding information in a playful,
 * handwritten-style font versus a clean, professional sans-serif font. The handwritten
 * font might feel too casual for important planning decisions, while an overly
 * corporate font might feel cold and impersonal for celebration planning.
 * 
 * System fonts represent the optimal choice for wedding planning applications because
 * they automatically adapt to each user's device and cultural preferences while
 * maintaining excellent readability and professional appearance. When Palestinian
 * couples use your application on their devices, system fonts ensure text appears
 * in their preferred typeface that feels familiar and comfortable for their specific
 * device and language settings.
 * 
 * System fonts also provide technical advantages including faster loading times,
 * consistent rendering across different devices, automatic optimization for screen
 * reading, and seamless integration with device accessibility features that might
 * be important for users with visual differences.
 */

/**
 * Primary Font Family - System Default
 * 
 * Uses the default system font for each device platform, ensuring optimal readability,
 * fast loading, and familiar appearance for users while maintaining professional
 * presentation appropriate for wedding planning contexts. System fonts automatically
 * adapt to user preferences and cultural settings.
 * 
 * The system font stack provides fallbacks that ensure consistent presentation
 * across all devices and platforms while respecting user accessibility preferences
 * and cultural typography settings that might be important for Palestinian users.
 * 
 * Technical benefits: Fast loading, excellent readability, automatic accessibility
 * support, cultural adaptation, and consistent rendering across all platforms.
 * 
 * Aesthetic benefits: Clean, professional appearance that feels trustworthy for
 * wedding planning decisions while remaining neutral enough to let content and
 * colors create the primary emotional impact.
 */
export const fontFamily = 'System';

/**
 * Comprehensive Font Stack for Cross-Platform Consistency
 * 
 * Complete font fallback system that ensures consistent typography presentation
 * across all devices and platforms while maintaining readability and professional
 * appearance regardless of user's specific device or system configuration.
 * 
 * This stack prioritizes system fonts while providing fallbacks that maintain
 * similar visual characteristics if system fonts are unavailable.
 */
export const fontStack = {
  system: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  sansSerif: 'Arial, "Helvetica Neue", Helvetica, sans-serif',
  serif: 'Georgia, "Times New Roman", Times, serif',
  monospace: '"Courier New", Courier, monospace'
};

/**
 * Typography Combination Presets: Common Text Style Patterns
 * 
 * EDUCATIONAL CONCEPT: Why do typography presets improve consistency and efficiency?
 * 
 * Think about how professional chefs create signature sauce recipes that they use
 * across multiple dishes. Rather than mixing ingredients from scratch every time,
 * they have proven combinations that create consistent, high-quality results.
 * Typography presets work the same way - they combine font size, weight, and spacing
 * in tested combinations that create excellent readability and visual appeal
 * across different contexts.
 * 
 * These presets also ensure consistency across your development team and future
 * application updates. Instead of individual developers choosing font combinations
 * that might vary slightly and create inconsistent user experiences, everyone
 * uses the same tested combinations that maintain professional presentation.
 */

/**
 * Heading Typography Combinations
 * 
 * Pre-configured combinations for different heading contexts throughout your
 * wedding planning application, ensuring consistent hierarchy and professional
 * presentation that guides user attention appropriately.
 */
export const headings = {
  h1: {
    fontSize: title,
    fontWeight: bold,
    fontFamily: fontFamily,
    usage: 'Main screen titles and primary headings'
  },
  h2: {
    fontSize: large,
    fontWeight: semiBold,
    fontFamily: fontFamily,
    usage: 'Section headings and major content areas'
  },
  h3: {
    fontSize: medium,
    fontWeight: bold,
    fontFamily: fontFamily,
    usage: 'Subsection headings and important labels'
  }
};

/**
 * Body Text Typography Combinations
 * 
 * Optimized combinations for different body text contexts, ensuring comfortable
 * reading experiences across various content types while maintaining consistent
 * visual hierarchy that supports wedding planning decision-making processes.
 */
export const body = {
  primary: {
    fontSize: medium,
    fontWeight: regular,
    fontFamily: fontFamily,
    usage: 'Main body text, descriptions, explanations'
  },
  secondary: {
    fontSize: small,
    fontWeight: regular,
    fontFamily: fontFamily,
    usage: 'Supporting text, details, additional information'
  },
  emphasized: {
    fontSize: medium,
    fontWeight: semiBold,
    fontFamily: fontFamily,
    usage: 'Important body text requiring gentle emphasis'
  }
};

/**
 * Interface Typography Combinations
 * 
 * Specialized combinations for interactive elements and interface components,
 * ensuring buttons, labels, and navigation elements maintain consistent appearance
 * and appropriate emphasis for wedding planning user interactions.
 */
export const interface = {
  button: {
    fontSize: medium,
    fontWeight: semiBold,
    fontFamily: fontFamily,
    usage: 'Button text and primary interactive elements'
  },
  label: {
    fontSize: small,
    fontWeight: semiBold,
    fontFamily: fontFamily,
    usage: 'Form labels and field identifiers'
  },
  navigation: {
    fontSize: medium,
    fontWeight: regular,
    fontFamily: fontFamily,
    usage: 'Navigation items and menu elements'
  }
};

/**
 * Typography System Architecture and Cultural Considerations
 * 
 * This typography system demonstrates several important design principles for
 * Palestinian wedding planning applications:
 * 
 * 1. **Cultural Adaptability**: System fonts respect user language and cultural preferences
 * 2. **Accessibility Compliance**: Size and weight choices support all users effectively
 * 3. **Professional Presentation**: Typography builds trust during important planning
 * 4. **Information Hierarchy**: Clear size and weight relationships guide user attention
 * 5. **Emotional Appropriateness**: Font choices feel suitable for celebration planning
 * 6. **Technical Optimization**: System fonts ensure fast loading and consistent rendering
 * 
 * Future expansion possibilities for enhanced Palestinian wedding planning support:
 * 
 * - Arabic typography integration with appropriate font choices for Arabic text
 * - Cultural font variations that honor traditional Palestinian calligraphy
 * - Seasonal typography adjustments for different celebration periods
 * - Accessibility enhancements for users with visual differences
 * - Integration with Palestinian cultural design elements and traditional patterns
 * - Regional customization for different Palestinian communities and preferences
 * 
 * Usage guidelines for maintaining consistency across your application development:
 * 
 * - Always use preset combinations rather than mixing individual properties randomly
 * - Maintain clear hierarchy by using larger sizes for more important information
 * - Reserve bold weights for truly important content to avoid diluting emphasis
 * - Test typography combinations across different devices and screen sizes regularly
 * - Consider Arabic text integration needs when planning future internationalization
 * - Ensure color and typography combinations maintain accessibility across all content
 * 
 * This typography foundation creates the textual voice of your Palestinian wedding
 * planning application, ensuring every word feels supportive, professional, and
 * culturally appropriate for couples planning the most important celebration of
 * their lives together.
 */

// Export font sizes for direct usage
export const fontSize = {
  small,
  medium,
  large,
  title
};

// Export font weights for direct usage  
export const fontWeight = {
  regular,
  semiBold,
  bold
};

// Export complete typography system
export const typography = {
  fontSize: {
    small,
    medium, 
    large,
    title
  },
  fontWeight: {
    regular,
    semiBold,
    bold
  },
  fontFamily,
  fontStack,
  presets: {
    headings,
    body,
    interface
  }
};

// Export as default for convenient importing
export default typography;