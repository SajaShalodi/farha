import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

/**
 * Button Component: The Foundation of User Interaction
 * 
 * EDUCATIONAL CONCEPT: Why do we need a reusable button component?
 * 
 * Think of this component as creating a "button template" that ensures every
 * interactive element in your app looks and behaves consistently. Instead of
 * recreating button styling dozens of times across different screens, we
 * create one well-designed, thoroughly tested button that can adapt to
 * different contexts while maintaining visual consistency.
 * 
 * This component demonstrates several important React principles:
 * 1. **Props-based customization**: Different variants without code duplication
 * 2. **Style composition**: Base styles + variant styles + custom overrides
 * 3. **Accessibility**: Proper touch targets and semantic behavior
 * 4. **Flexibility**: Supports icons, custom styling, and various use cases
 * 
 * The wedding theme colors create emotional resonance - soft pink feels
 * romantic and approachable, while maintaining professional interaction standards.
 */
const Button = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
  style,
  textStyle,
  leftIcon,
  rightIcon,
  ...otherProps
}) => {
  
  /**
   * Dynamic Style Selection Based on Variant
   * 
   * This pattern allows the same component to serve multiple design needs:
   * - Primary: Bold, attention-grabbing for main actions
   * - Outline: Subtle, secondary actions that don't compete with primary
   * - Disabled: Clear visual feedback that interaction isn't available
   * 
   * The style array pattern ([baseStyle, variantStyle, customStyle]) ensures
   * that custom styles can override defaults while maintaining consistency.
   */
  const getButtonStyle = () => {
    const baseStyle = [styles.button];
    
    if (disabled) {
      baseStyle.push(styles.disabled);
    } else {
      switch (variant) {
        case 'outline':
          baseStyle.push(styles.outline);
          break;
        case 'primary':
        default:
          baseStyle.push(styles.primary);
          break;
      }
    }
    
    // Allow custom style overrides while maintaining base functionality
    if (style) {
      baseStyle.push(style);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseTextStyle = [styles.text];
    
    if (disabled) {
      baseTextStyle.push(styles.disabledText);
    } else {
      switch (variant) {
        case 'outline':
          baseTextStyle.push(styles.outlineText);
          break;
        case 'primary':
        default:
          baseTextStyle.push(styles.primaryText);
          break;
      }
    }
    
    // Allow custom text style overrides
    if (textStyle) {
      baseTextStyle.push(textStyle);
    }
    
    return baseTextStyle;
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
      activeOpacity={disabled ? 1 : 0.8}
      {...otherProps}
    >
      <View style={styles.content}>
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <Text style={getTextStyle()}>{title}</Text>
        {rightIcon && <View style={styles.rightIcon}>{rightIcon}</View>}
      </View>
    </TouchableOpacity>
  );
};

/**
 * StyleSheet: Wedding-Themed Button Aesthetics
 * 
 * These styles create buttons that feel appropriate for wedding planning -
 * romantic but professional, elegant but approachable. The rounded corners
 * and generous padding create comfortable touch targets while the color
 * scheme reinforces the celebration theme throughout your app.
 */
const styles = StyleSheet.create({
  button: {
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 24,
    minHeight: 48, // Ensures accessible touch target size
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Primary variant: Bold and attention-grabbing
  primary: {
    backgroundColor: '#F8BBD9', // Soft pink
    elevation: 2, // Android shadow
    shadowColor: '#F8BBD9', // iOS shadow
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  
  // Outline variant: Subtle and secondary
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: '#F8BBD9',
  },
  
  // Disabled state: Clear visual feedback
  disabled: {
    backgroundColor: '#F0F0F0',
    elevation: 0,
    shadowOpacity: 0,
  },
  
  // Text styling for different variants
  text: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  
  primaryText: {
    color: '#FFFFFF',
  },
  
  outlineText: {
    color: '#F8BBD9',
  },
  
  disabledText: {
    color: '#999999',
  },
  
  // Icon spacing
  leftIcon: {
    marginRight: 8,
  },
  
  rightIcon: {
    marginLeft: 8,
  },
});

export default Button;