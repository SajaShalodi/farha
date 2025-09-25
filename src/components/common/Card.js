import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';

/**
 * Card Component: The Visual Foundation for Content Organization
 * 
 * EDUCATIONAL CONCEPT: Why are card components so important in mobile design?
 * 
 * Think of cards as the digital equivalent of laying out wedding planning
 * materials on a clean table - each card creates a distinct visual space
 * that helps users understand how information is organized. Cards provide:
 * 
 * 1. **Visual Hierarchy**: Clear boundaries between different content areas
 * 2. **Content Grouping**: Related information feels connected within each card
 * 3. **Interactive Feedback**: Cards can respond to touch, creating engagement
 * 4. **Professional Polish**: Shadows and rounded corners feel premium
 * 5. **Flexibility**: Same component works for services, budgets, planning items
 * 
 * This component demonstrates the "container pattern" in React - a wrapper
 * that provides consistent styling and behavior while allowing completely
 * flexible content inside. You'll use this pattern throughout your career
 * because it creates reusability without constraining creativity.
 */
const Card = ({
  children,
  style,
  onPress,
  disabled = false,
  variant = 'default',
  ...otherProps
}) => {
  
  /**
   * Dynamic Container Selection
   * 
   * This clever pattern determines whether the card should be touchable
   * based on whether an onPress handler is provided. If someone gives us
   * an onPress function, we assume they want the entire card to be
   * interactive (like tapping a service card to view details). If no
   * onPress is provided, we create a simple View container.
   * 
   * This approach makes the component intuitive - developers don't need
   * to remember to set an "interactive" prop, the component automatically
   * becomes interactive when given an interaction handler.
   */
  const Container = onPress ? TouchableOpacity : View;
  
  /**
   * Style Composition for Different Card Variants
   * 
   * Just like our Button component, we support different visual variants
   * while maintaining the same core functionality. This allows cards to
   * adapt to different contexts (service cards vs. budget summary cards)
   * while keeping the implementation simple and maintainable.
   */
  const getCardStyle = () => {
    const baseStyle = [styles.card];
    
    // Add variant-specific styling
    switch (variant) {
      case 'elevated':
        baseStyle.push(styles.elevated);
        break;
      case 'bordered':
        baseStyle.push(styles.bordered);
        break;
      case 'default':
      default:
        baseStyle.push(styles.default);
        break;
    }
    
    // Add disabled styling if card is not interactive
    if (disabled && onPress) {
      baseStyle.push(styles.disabled);
    }
    
    // Allow custom style overrides
    if (style) {
      baseStyle.push(style);
    }
    
    return baseStyle;
  };

  return (
    <Container
      style={getCardStyle()}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      activeOpacity={onPress ? 0.95 : 1} // Subtle press feedback for interactive cards
      {...otherProps}
    >
      {children}
    </Container>
  );
};

/**
 * StyleSheet: Creating Wedding-Appropriate Card Aesthetics
 * 
 * These styles create the visual foundation that makes your app feel
 * polished and professional. The subtle shadows create depth without
 * being distracting, while the rounded corners feel modern and friendly.
 * 
 * The color choices maintain the wedding theme while ensuring that
 * cards provide a clean, readable foundation for whatever content
 * they contain.
 */
const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 16,
    marginVertical: 4, // Small default margin for stacked cards
  },
  
  // Default variant: Clean and simple
  default: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    elevation: 1, // Subtle Android shadow
    shadowColor: '#000000', // iOS shadow
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  
  // Elevated variant: More prominent for important content
  elevated: {
    backgroundColor: '#FFFFFF',
    elevation: 4, // More pronounced Android shadow
    shadowColor: '#000000', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  
  // Bordered variant: Subtle alternative to shadows
  bordered: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#F8BBD9', // Wedding theme accent
    elevation: 0,
    shadowOpacity: 0,
  },
  
  // Disabled state for interactive cards
  disabled: {
    opacity: 0.6,
    backgroundColor: '#F8F8F8',
  },
});

export default Card;