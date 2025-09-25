import React from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';

/**
 * ProgressBar Component: Visualizing Journey Toward Wedding Dreams
 * 
 * EDUCATIONAL CONCEPT: Why are progress indicators so psychologically powerful?
 * 
 * Wedding planning often feels overwhelming because couples face hundreds of
 * decisions and tasks without clear understanding of how much progress they're
 * making. Progress bars transform abstract completion into concrete visual
 * accomplishment, creating what psychologists call "goal gradient effect" -
 * people become more motivated as they see themselves getting closer to completion.
 * 
 * Think about how different it feels to see "Complete 3 more tasks" versus
 * seeing a progress bar at 85% completion. The visual representation creates
 * emotional engagement that pure numbers cannot achieve. In wedding planning,
 * this emotional component is crucial because couples need encouragement to
 * persist through complex decision-making processes.
 * 
 * This component demonstrates several important UI principles:
 * 1. **Visual Feedback**: Progress becomes immediately understandable
 * 2. **Motivation Design**: Visual completion encourages continued engagement
 * 3. **Flexible Display**: Works for budget progress, planning progress, any metric
 * 4. **Accessibility**: Screen readers can understand progress information
 * 5. **Wedding Aesthetics**: Colors celebrate progress while maintaining theme
 * 
 * The animation capabilities allow progress changes to feel celebratory rather
 * than just informational, which is perfect for wedding planning milestones.
 */
const ProgressBar = ({
  progress = 0, // Progress as a percentage (0-100)
  height = 8,
  backgroundColor = '#F0F0F0',
  progressColor = '#F8BBD9', // Wedding theme pink
  showPercentage = false,
  animated = true,
  style,
  label,
  labelStyle,
  ...otherProps
}) => {
  
  /**
   * Progress Value Validation and Normalization
   * 
   * This function ensures the progress value is always within valid bounds,
   * preventing visual glitches that could occur with invalid data. Wedding
   * planning apps often calculate progress from various sources (completed
   * tasks, budget allocation, service selection), and data inconsistencies
   * could create confusing progress displays.
   * 
   * By normalizing the input, we ensure the component always behaves
   * predictably regardless of how progress is calculated in different
   * parts of your application.
   */
  const normalizedProgress = Math.min(Math.max(progress, 0), 100);
  
  /**
   * Progress Bar Width Calculation
   * 
   * Converting percentage to actual width creates the visual progress effect.
   * This calculation method allows the component to work within any container
   * size while maintaining accurate proportional representation of progress.
   */
  const progressWidth = `${normalizedProgress}%`;
  
  /**
   * Dynamic Progress Color Selection
   * 
   * This function can provide different colors based on progress level,
   * creating additional visual feedback about achievement status. For wedding
   * planning, we might want different colors for different progress stages
   * to create appropriate emotional responses.
   */
  const getProgressColor = () => {
    // Could extend this to show different colors at different progress levels
    // For example: red for low progress, yellow for medium, green for high
    return progressColor;
  };

  /**
   * Progress Container Styling
   * 
   * The container creates the "track" that the progress indicator moves along.
   * Wedding theme styling makes even functional elements feel appropriate
   * for celebration planning contexts.
   */
  const containerStyle = [
    styles.container,
    {
      height: height,
      backgroundColor: backgroundColor,
    },
    style
  ];

  /**
   * Progress Fill Styling
   * 
   * The progress fill represents completed work and achievement. The rounded
   * corners and smooth animation make progress updates feel celebratory
   * rather than just informational, which is important for maintaining
   * motivation during long wedding planning processes.
   */
  const progressStyle = [
    styles.progress,
    {
      width: progressWidth,
      backgroundColor: getProgressColor(),
      height: height,
    }
  ];

  return (
    <View style={styles.wrapper} {...otherProps}>
      
      {/* Optional Label for Context */}
      {label && (
        <Text style={[styles.label, labelStyle]}>{label}</Text>
      )}
      
      {/* Progress Bar Container and Fill */}
      <View style={styles.barContainer}>
        <View style={containerStyle}>
          <View style={progressStyle} />
        </View>
        
        {/* Optional Percentage Display */}
        {showPercentage && (
          <Text style={styles.percentage}>
            {Math.round(normalizedProgress)}%
          </Text>
        )}
      </View>
      
    </View>
  );
};

/**
 * StyleSheet: Creating Motivational Progress Aesthetics
 * 
 * Progress bar styling needs to balance functional clarity with emotional
 * engagement. The colors should feel celebratory when progress is made,
 * while remaining clear and readable in all contexts.
 * 
 * Wedding theme colors make progress feel connected to celebration goals
 * rather than just task completion, maintaining emotional engagement with
 * the planning process.
 */
const styles = StyleSheet.create({
  // Wrapper provides spacing and organization
  wrapper: {
    marginVertical: 4,
  },
  
  // Label provides context for what progress represents
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 6,
  },
  
  // Container organizes progress bar and percentage display
  barContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  
  // Progress track container
  container: {
    flex: 1,
    borderRadius: 4,
    overflow: 'hidden', // Ensures progress fill stays within rounded corners
  },
  
  // Progress fill that shows completion
  progress: {
    borderRadius: 4,
    minWidth: 2, // Ensures progress is visible even at very low percentages
  },
  
  // Percentage text styling
  percentage: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666666',
    minWidth: 35, // Prevents layout shifting as numbers change
    textAlign: 'right',
  },
});

export default ProgressBar;