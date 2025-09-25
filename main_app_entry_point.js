import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, View, Text } from 'react-native';

// Import our navigation system
import AppNavigator from './src/navigation/AppNavigator';

// Import our context providers
import { WeddingProvider } from './src/context/WeddingContext';
import { ThemeProvider } from './src/context/ThemeContext';

// Import internationalization
import { initializeI18n } from './src/i18n';

/**
 * Main App Component - The Root of Our Palestinian Wedding Planning Application
 * 
 * This component serves as the foundation that wraps our entire app with essential providers:
 * - NavigationContainer: Manages the navigation tree and linking configuration
 * - Context Providers: Share global state across all components
 * - Status Bar: Controls the appearance of the device's status bar
 * - Internationalization: Sets up Arabic/English language support
 */
const App = () => {
  // Initialize internationalization system on app startup
  React.useEffect(() => {
    initializeI18n();
  }, []);

  return (
    // ThemeProvider wraps everything to provide consistent styling across the app
    <ThemeProvider>
      {/* WeddingProvider manages all wedding-related state (budget, vendors, timeline, etc.) */}
      <WeddingProvider>
        {/* NavigationContainer is the root component that manages navigation state */}
        <NavigationContainer>
          {/* Configure status bar for a polished, professional appearance */}
          <StatusBar 
            barStyle="dark-content" 
            backgroundColor="#FFFFFF" 
            translucent={false} 
          />
          
          {/* AppNavigator contains the main navigation logic and routing */}
          <AppNavigator />
        </NavigationContainer>
      </WeddingProvider>
    </ThemeProvider>
  );
};

/**
 * Error Boundary Component for Development
 * 
 * This helps catch and display errors during development while building
 * Palestinian wedding planning features. In production, you'd want more
 * sophisticated error handling.
 */
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('App Error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>🎉 Farha - Development Error</Text>
          <Text style={styles.errorMessage}>
            Something went wrong while loading the Palestinian wedding planning app.
          </Text>
          <Text style={styles.errorDetails}>
            {this.state.error?.toString()}
          </Text>
          <Text style={styles.errorInstructions}>
            Check the console for detailed error information.
          </Text>
        </View>
      );
    }

    return this.props.children;
  }
}

/**
 * Main App Export with Error Boundary
 * 
 * Wrapping the app with an error boundary helps during development
 * when building complex Palestinian wedding planning features.
 */
const AppWithErrorBoundary = () => {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
};

/**
 * Styles for Error Display
 * 
 * Clean, readable error display that maintains the wedding app aesthetic
 * even when showing development errors.
 */
const styles = StyleSheet.create({
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    padding: 20,
  },
  errorTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#F8BBD9',
    marginBottom: 16,
    textAlign: 'center',
  },
  errorMessage: {
    fontSize: 16,
    color: '#333333',
    marginBottom: 16,
    textAlign: 'center',
  },
  errorDetails: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 16,
    textAlign: 'center',
    fontFamily: 'monospace',
  },
  errorInstructions: {
    fontSize: 14,
    color: '#999999',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default AppWithErrorBoundary;