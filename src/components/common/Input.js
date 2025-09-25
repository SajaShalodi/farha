import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';

/**
 * Input Component: The Bridge Between Users and Data
 * 
 * EDUCATIONAL CONCEPT: Why do form inputs need such careful design consideration?
 * 
 * Form inputs are where your app asks couples to share their most personal and
 * important information - wedding dates, budgets, guest counts, and dreams for
 * their celebration. The design of these inputs significantly affects whether
 * users feel comfortable sharing this information or become anxious and abandon
 * the process.
 * 
 * Research in user experience shows that form design affects completion rates
 * more than almost any other interface element. Poor form design can reduce
 * completion by up to 80%, while thoughtful form design encourages users to
 * share the information needed to personalize their experience.
 * 
 * This component demonstrates several important form design principles:
 * 1. **Clear Labels**: Users always understand what information is requested
 * 2. **Visual Feedback**: Focus states show the system is responding to interaction
 * 3. **Error Handling**: Validation messages help rather than blame users
 * 4. **Accessibility**: Screen readers can understand and navigate the form
 * 5. **Wedding Aesthetics**: Colors and styling feel appropriate for the context
 * 
 * The goal isn't just to collect data - it's to make users feel confident and
 * supported while sharing information about their special celebration.
 */
const Input = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  multiline = false,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  style,
  inputStyle,
  labelStyle,
  errorStyle,
  required = false,
  ...otherProps
}) => {
  
  /**
   * Focus State Management
   * 
   * Tracking whether the input is currently focused allows us to provide
   * visual feedback that shows users the system is responding to their
   * interaction. This is particularly important for wedding planning forms
   * where couples might be entering emotionally significant information
   * and need reassurance that the system is working properly.
   */
  const [isFocused, setIsFocused] = useState(false);

  /**
   * Dynamic Styling Based on Input State
   * 
   * This function demonstrates how to create responsive interface elements
   * that provide clear feedback about their current state. The input container
   * changes appearance based on whether it's focused, contains an error, or
   * is in its default state. This visual feedback helps users understand
   * what's happening with their data entry.
   */
  const getInputContainerStyle = () => {
    const baseStyle = [styles.inputContainer];
    
    if (error) {
      // Error state takes priority - users need immediate feedback about issues
      baseStyle.push(styles.inputContainerError);
    } else if (isFocused) {
      // Focus state shows active interaction
      baseStyle.push(styles.inputContainerFocused);
    }
    
    // Allow custom styling while maintaining state-based feedback
    if (inputStyle) {
      baseStyle.push(inputStyle);
    }
    
    return baseStyle;
  };

  /**
   * Label Styling with Required Field Indication
   * 
   * The label serves as both instruction and visual design element. Required
   * fields get visual indication without being harsh or demanding, maintaining
   * the supportive tone appropriate for wedding planning while clearly
   * communicating what information is essential.
   */
  const getLabelStyle = () => {
    const baseStyle = [styles.label];
    
    // Custom label styling takes precedence
    if (labelStyle) {
      baseStyle.push(labelStyle);
    }
    
    return baseStyle;
  };

  return (
    <View style={[styles.container, style]}>
      {/* Label with Required Indicator */}
      {label && (
        <Text style={getLabelStyle()}>
          {label}
          {required && <Text style={styles.required}> *</Text>}
        </Text>
      )}
      
      {/* Input Field with State-Responsive Styling */}
      <View style={getInputContainerStyle()}>
        <TextInput
          style={[
            styles.input,
            multiline && styles.multilineInput
          ]}
          placeholder={placeholder}
          placeholderTextColor="#999999"
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          multiline={multiline}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          {...otherProps}
        />
      </View>
      
      {/* Error Message Display */}
      {error && (
        <Text style={[styles.errorText, errorStyle]}>
          {error}
        </Text>
      )}
    </View>
  );
};

/**
 * StyleSheet: Creating Wedding-Appropriate Form Aesthetics
 * 
 * Form styling requires balancing multiple priorities - the inputs need to
 * feel professional and trustworthy (since users are entering important
 * personal information), while also maintaining the romantic wedding theme
 * that makes your app feel appropriate for celebration planning.
 * 
 * The generous padding and rounded corners create touch-friendly interfaces
 * that work well on mobile devices, while the soft colors maintain the
 * wedding aesthetic without being distracting during data entry.
 */
const styles = StyleSheet.create({
  container: {
    marginVertical: 8,
  },
  
  // Label styling that balances instruction with aesthetic appeal
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 6,
  },
  
  // Required field indicator - noticeable but not alarming
  required: {
    color: '#F8BBD9', // Wedding theme color rather than harsh red
  },
  
  // Input container provides the visual foundation
  inputContainer: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  
  // Focused state shows active interaction
  inputContainerFocused: {
    borderColor: '#F8BBD9', // Wedding theme accent
    borderWidth: 2,
    elevation: 2, // Subtle shadow for prominence
    shadowColor: '#F8BBD9',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  
  // Error state provides clear feedback without being harsh
  inputContainerError: {
    borderColor: '#FF6B6B', // Warm red rather than harsh error red
    borderWidth: 2,
  },
  
  // Text input styling for comfortable interaction
  input: {
    paddingHorizontal: 12,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333333',
    minHeight: 48, // Ensures comfortable touch target
  },
  
  // Multiline input gets additional height
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top', // Android multiline alignment
  },
  
  // Error message styling - helpful rather than punitive
  errorText: {
    fontSize: 12,
    color: '#FF6B6B',
    marginTop: 4,
    marginLeft: 4,
  },
});

export default Input;