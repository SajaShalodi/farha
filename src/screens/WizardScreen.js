import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';

// Import context for state management across the entire app
import { WeddingContext } from '../context/WeddingContext';

// Import reusable components
import Button from '../components/common/Button';
import Input from '../components/common/Input';

/**
 * WizardScreen: Transforming Overwhelming Planning into Manageable Steps
 * 
 * EDUCATIONAL CONCEPT: Why do wizards reduce anxiety and improve completion rates?
 * 
 * Imagine walking into a wedding planning office where everything is organized
 * vs. one where forms, catalogs, and options are scattered everywhere. The wizard
 * creates the organized experience digitally.
 * 
 * Psychological benefits of step-by-step onboarding:
 * 1. **Reduced Cognitive Load**: Users focus on one decision at a time
 * 2. **Progress Sensation**: Each step creates a sense of accomplishment  
 * 3. **Commitment Escalation**: Small steps build investment in the process
 * 4. **Error Prevention**: Validation happens incrementally, not all at once
 * 5. **Cultural Sensitivity**: We can adapt questions based on previous answers
 * 
 * Technical benefits:
 * 1. **Data Quality**: Focused questions get better, more thoughtful responses
 * 2. **Abandonment Recovery**: We know exactly where users struggle
 * 3. **Personalization**: Each step can adapt based on previous selections
 * 4. **Validation**: We catch and fix issues before they compound
 */
const WizardScreen = () => {
  
  // ===================================================================
  // STATE MANAGEMENT: Tracking Progress and Collecting Information
  // ===================================================================
  
  /**
   * Current Step Tracking
   * 
   * Think of this as the page number in a guided workbook. We always know
   * exactly where the user is in their journey, which enables us to:
   * - Show appropriate content and questions
   * - Enable/disable navigation buttons correctly
   * - Provide accurate progress indicators
   * - Handle back navigation properly
   */
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 5;
  
  /**
   * Temporary Form Data Storage
   * 
   * This holds the user's responses as they move through the wizard.
   * We keep this separate from the global context until completion
   * because users might abandon the wizard partway through.
   * 
   * Only when they complete all steps do we commit this data to
   * the permanent wedding context, ensuring data integrity.
   */
  const [formData, setFormData] = useState({
    weddingDate: '',
    location: '',
    budget: '',
    weddingType: '',
    services: [],
  });

  // Access to global wedding state and navigation
  const { updateWeddingData } = useContext(WeddingContext);
  const navigation = useNavigation();

  // ===================================================================
  // PALESTINIAN CITIES: Culturally Relevant Location Options
  // ===================================================================
  
  /**
   * Location Options: Reflecting Cultural Geography
   * 
   * These cities represent important Palestinian wedding destinations,
   * each with their own venue options, vendor networks, and cultural
   * significance. By including specific locations rather than generic
   * "city" options, we demonstrate cultural understanding and enable
   * location-specific vendor recommendations later.
   */
  const locationOptions = [
    'Jerusalem',
    'Al-Eizariya', 
    'Al-Ram',
    'Hebron',
    'Bethlehem',
    'Beit Jala'
  ];

  /**
   * Wedding Services: Core Palestinian Wedding Elements
   * 
   * These services reflect the essential components of Palestinian weddings:
   * - Hall: The reception venue (fundamental requirement)
   * - Salon: Beauty services (cultural importance of bridal preparation)  
   * - Planner: Professional coordination (complexity management)
   * - Zaffa: Traditional musical procession (cultural celebration)
   */
  const serviceOptions = [
    { id: 'hall', name: 'Hall Rental' },
    { id: 'salon', name: 'Beauty Salon' },
    { id: 'planner', name: 'Wedding Planner' },
    { id: 'zaffa', name: 'Zaffa Traditional Music' }
  ];

  // ===================================================================
  // FORM HANDLING: Managing User Input Across Steps
  // ===================================================================
  
  /**
   * Update Form Data Handler
   * 
   * This function manages changes to form fields while maintaining
   * immutability principles. Each update creates a new form state
   * object rather than mutating the existing one, which prevents
   * bugs and enables features like undo/redo in the future.
   */
  const updateFormData = (field, value) => {
    setFormData(prevData => ({
      ...prevData,
      [field]: value
    }));
  };

  /**
   * Service Selection Handler
   * 
   * Managing multi-select options requires special handling. Users
   * can select multiple services, so we need to add/remove items
   * from an array while maintaining the other selections.
   */
  const toggleService = (serviceId) => {
    setFormData(prevData => ({
      ...prevData,
      services: prevData.services.includes(serviceId)
        ? prevData.services.filter(id => id !== serviceId)
        : [...prevData.services, serviceId]
    }));
  };

  // ===================================================================
  // NAVIGATION LOGIC: Moving Through the Wizard
  // ===================================================================
  
  /**
   * Next Step Handler
   * 
   * Before advancing, we validate the current step's required fields.
   * This prevents users from skipping essential information and
   * provides immediate feedback about what needs attention.
   */
  const handleNext = () => {
    // Validate current step before proceeding
    if (!isCurrentStepValid()) {
      alert('Please complete all required fields before continuing.');
      return;
    }

    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    } else {
      // Wizard completion - save data and navigate to main app
      handleComplete();
    }
  };

  /**
   * Previous Step Handler
   * 
   * Going backward should always be allowed (no validation required)
   * because users might want to change previous answers based on
   * new information or reconsideration.
   */
  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  /**
   * Step Validation Logic
   * 
   * Each step has different validation requirements. Date and budget
   * need values, location needs a selection, etc. This centralized
   * validation makes it easy to modify requirements later.
   */
  const isCurrentStepValid = () => {
    switch (currentStep) {
      case 1: return formData.weddingDate.trim() !== '';
      case 2: return formData.location !== '';
      case 3: return formData.budget.trim() !== '';
      case 4: return formData.weddingType !== '';
      case 5: return formData.services.length > 0;
      default: return true;
    }
  };

  /**
   * Wizard Completion Handler
   * 
   * When users complete all steps, we commit their data to the global
   * wedding context and navigate them to the services screen where
   * they can start exploring vendor options based on their selections.
   */
  const handleComplete = () => {
    // Save the collected data to global wedding context
    updateWeddingData({
      basicDetails: formData,
      isWizardComplete: true
    });

    // Navigate to services screen to continue the wedding planning journey
    navigation.navigate('Services');
  };

  // ===================================================================
  // STEP RENDERING: Dynamic Content Based on Current Position
  // ===================================================================
  
  /**
   * Dynamic Step Content Renderer
   * 
   * Each step shows different form fields and instructions. This approach
   * keeps the interface focused and prevents overwhelming users with
   * too much information at once.
   */
  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>When is your wedding?</Text>
            <Text style={styles.stepDescription}>
              Your wedding date helps us recommend vendors with availability
              and suggest appropriate timeline milestones.
            </Text>
            <Input
              placeholder="MM/DD/YYYY"
              value={formData.weddingDate}
              onChangeText={(value) => updateFormData('weddingDate', value)}
              style={styles.input}
            />
          </View>
        );

      case 2:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Where will you celebrate?</Text>
            <Text style={styles.stepDescription}>
              Location helps us connect you with local vendors and venues.
            </Text>
            {locationOptions.map((city) => (
              <Button
                key={city}
                title={city}
                onPress={() => updateFormData('location', city)}
                style={[
                  styles.optionButton,
                  formData.location === city && styles.selectedOption
                ]}
                textStyle={[
                  styles.optionText,
                  formData.location === city && styles.selectedOptionText
                ]}
              />
            ))}
          </View>
        );

      case 3:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>What's your budget range?</Text>
            <Text style={styles.stepDescription}>
              Budget helps us recommend appropriate vendors and services.
            </Text>
            <Input
              placeholder="Enter amount (e.g., 15000)"
              value={formData.budget}
              onChangeText={(value) => updateFormData('budget', value)}
              keyboardType="numeric"
              style={styles.input}
            />
          </View>
        );

      case 4:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>What type of celebration?</Text>
            <Text style={styles.stepDescription}>
              This helps us suggest appropriate venues and service providers.
            </Text>
            {['Mixed', 'Non-Mixed'].map((type) => (
              <Button
                key={type}
                title={type}
                onPress={() => updateFormData('weddingType', type)}
                style={[
                  styles.optionButton,
                  formData.weddingType === type && styles.selectedOption
                ]}
                textStyle={[
                  styles.optionText,
                  formData.weddingType === type && styles.selectedOptionText
                ]}
              />
            ))}
          </View>
        );

      case 5:
        return (
          <View style={styles.stepContainer}>
            <Text style={styles.stepTitle}>Which services do you need?</Text>
            <Text style={styles.stepDescription}>
              Select all services you're interested in. You can modify this later.
            </Text>
            {serviceOptions.map((service) => (
              <Button
                key={service.id}
                title={service.name}
                onPress={() => toggleService(service.id)}
                style={[
                  styles.optionButton,
                  formData.services.includes(service.id) && styles.selectedOption
                ]}
                textStyle={[
                  styles.optionText,
                  formData.services.includes(service.id) && styles.selectedOptionText
                ]}
              />
            ))}
          </View>
        );

      default:
        return null;
    }
  };

  // ===================================================================
  // USER INTERFACE: Creating the Guided Experience
  // ===================================================================
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Step {currentStep} of {totalSteps}
          </Text>
          <View style={styles.progressBar}>
            <View 
              style={[
                styles.progressFill, 
                { width: `${(currentStep / totalSteps) * 100}%` }
              ]} 
            />
          </View>
        </View>

        {/* Dynamic Step Content */}
        {renderCurrentStep()}

        {/* Navigation Buttons */}
        <View style={styles.navigationContainer}>
          {currentStep > 1 && (
            <Button
              title="Back"
              onPress={handlePrevious}
              style={styles.backButton}
              textStyle={styles.backButtonText}
            />
          )}
          
          <Button
            title={currentStep === totalSteps ? "Complete Setup" : "Next"}
            onPress={handleNext}
            style={styles.nextButton}
            textStyle={styles.nextButtonText}
          />
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
};

// ===================================================================
// STYLING: Creating Visual Hierarchy and Wedding Aesthetics
// ===================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  
  scrollContent: {
    padding: 24,
    minHeight: '100%',
  },
  
  progressContainer: {
    marginBottom: 32,
  },
  
  progressText: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
    textAlign: 'center',
  },
  
  progressBar: {
    height: 4,
    backgroundColor: '#F0F0F0',
    borderRadius: 2,
  },
  
  progressFill: {
    height: '100%',
    backgroundColor: '#F8BBD9',
    borderRadius: 2,
  },
  
  stepContainer: {
    flex: 1,
    marginBottom: 32,
  },
  
  stepTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
    textAlign: 'center',
  },
  
  stepDescription: {
    fontSize: 16,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 22,
  },
  
  input: {
    marginBottom: 16,
  },
  
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#F8BBD9',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  
  selectedOption: {
    backgroundColor: '#F8BBD9',
  },
  
  optionText: {
    fontSize: 16,
    color: '#F8BBD9',
    textAlign: 'center',
    fontWeight: '500',
  },
  
  selectedOptionText: {
    color: '#FFFFFF',
  },
  
  navigationContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: 24,
  },
  
  backButton: {
    backgroundColor: '#F0F0F0',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  
  backButtonText: {
    color: '#666666',
    fontSize: 16,
    fontWeight: '500',
  },
  
  nextButton: {
    backgroundColor: '#F8BBD9',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default WizardScreen;