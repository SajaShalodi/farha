import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { PieChart } from 'react-native-chart-kit';

/**
 * BudgetChart Component: Transforming Numbers Into Visual Understanding
 * 
 * EDUCATIONAL CONCEPT: Why do we need a wrapper component for charts?
 * 
 * Think about the difference between using a chart library directly versus
 * creating a wrapper component that adapts the library to your specific needs.
 * Direct usage would mean configuring chart styling, handling data formatting,
 * and managing error states in every location where you need a chart.
 * 
 * The wrapper component pattern provides several crucial advantages:
 * 
 * 1. **Consistency**: All charts throughout your app look and behave the same
 * 2. **Maintainability**: Chart library changes only require updates in one place
 * 3. **Wedding Theme Integration**: Charts automatically match your app's aesthetics
 * 4. **Error Handling**: Graceful fallbacks when data is invalid or missing
 * 5. **Performance**: Optimized rendering and data processing
 * 6. **Accessibility**: Screen reader support and responsive design
 * 
 * This component demonstrates the "adapter pattern" - we take a generic chart
 * library and adapt it specifically for wedding budget visualization needs.
 * The result is a component that other developers on your team can use without
 * needing to understand chart library configuration details.
 * 
 * In wedding planning contexts, visual data representation helps couples
 * understand their financial choices intuitively rather than through
 * complex numerical analysis. This component makes that visual understanding
 * consistently available throughout your application.
 */
const BudgetChart = ({
  data = [],
  width = 300,
  height = 220,
  chartConfig,
  style,
  showLegend = true,
  emptyStateMessage = "No budget data available",
  ...otherProps
}) => {
  
  /**
   * Data Validation and Preprocessing
   * 
   * Chart libraries often expect data in very specific formats and can crash
   * or display incorrectly when given invalid data. This preprocessing step
   * ensures that we always provide valid data to the chart library, regardless
   * of what data comes from other parts of your application.
   * 
   * Wedding budget data comes from various sources (service selections, user
   * inputs, calculated totals) and inconsistencies are common. This validation
   * layer protects against data issues while providing clear fallback behavior.
   */
  const isValidData = Array.isArray(data) && data.length > 0 && 
    data.every(item => item.name && typeof item.amount === 'number' && item.amount > 0);

  /**
   * Chart Configuration with Wedding Theme
   * 
   * This configuration creates charts that feel integrated with your wedding
   * planning app rather than like generic business charts. The color scheme,
   * typography, and styling choices reinforce the celebration context while
   * maintaining professional data visualization standards.
   * 
   * The configuration can be overridden for specific use cases while providing
   * sensible defaults that work well in most wedding planning contexts.
   */
  const defaultChartConfig = {
    backgroundColor: '#FFFFFF',
    backgroundGradientFrom: '#FFFFFF',
    backgroundGradientTo: '#FFFFFF',
    color: (opacity = 1) => `rgba(248, 187, 217, ${opacity})`, // Wedding pink
    labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
    strokeWidth: 2,
    barPercentage: 0.7,
    useShadowColorFromDataset: false,
    style: {
      borderRadius: 12,
    },
    ...chartConfig // Allow custom configuration overrides
  };

  /**
   * Legend Component for Enhanced Understanding
   * 
   * While the chart provides visual proportion understanding, the legend
   * gives couples specific details about each budget category. This combination
   * of visual overview and detailed information supports both quick decision-making
   * and thorough financial planning.
   * 
   * The legend styling maintains wedding theme aesthetics while ensuring
   * that financial information remains clearly readable and accessible.
   */
  const renderLegend = () => {
    if (!showLegend || !isValidData) return null;

    return (
      <View style={styles.legendContainer}>
        <Text style={styles.legendTitle}>Budget Breakdown</Text>
        {data.map((item, index) => (
          <View key={index} style={styles.legendItem}>
            <View 
              style={[styles.legendColorDot, { backgroundColor: item.color }]} 
            />
            <Text style={styles.legendText}>
              {item.name}: ${item.amount.toLocaleString()}
            </Text>
            <Text style={styles.legendPercentage}>
              ({item.percentage}%)
            </Text>
          </View>
        ))}
      </View>
    );
  };

  /**
   * Empty State Component for Graceful Fallback
   * 
   * When couples haven't selected services yet or data is unavailable,
   * showing an empty chart would be confusing and unhelpful. The empty
   * state provides clear guidance about why the chart isn't displaying
   * and what couples can do to see their budget visualization.
   * 
   * This approach transforms potentially frustrating empty states into
   * encouraging invitations for continued wedding planning engagement.
   */
  const renderEmptyState = () => (
    <View style={[styles.emptyStateContainer, { width, height }]}>
      <Text style={styles.emptyStateIcon}>📊</Text>
      <Text style={styles.emptyStateText}>{emptyStateMessage}</Text>
      <Text style={styles.emptyStateSubtext}>
        Start selecting wedding services to see your budget breakdown
      </Text>
    </View>
  );

  /**
   * Chart Rendering with Error Handling
   * 
   * Chart libraries can be finicky about data formats and rendering contexts.
   * This error handling ensures that chart rendering problems don't crash
   * your entire app, while providing useful fallback information for couples
   * who encounter data visualization issues.
   */
  const renderChart = () => {
    try {
      return (
        <PieChart
          data={data}
          width={width}
          height={height}
          chartConfig={defaultChartConfig}
          accessor="amount" // The data property that represents values
          backgroundColor="transparent"
          paddingLeft="15"
          center={[10, 10]} // Adjust chart positioning
          absolute // Show absolute values instead of percentages in segments
          style={[styles.chartStyle, style]}
          {...otherProps}
        />
      );
    } catch (error) {
      console.error('Error rendering budget chart:', error);
      return (
        <View style={[styles.errorContainer, { width, height }]}>
          <Text style={styles.errorText}>Chart unavailable</Text>
          <Text style={styles.errorSubtext}>
            Unable to display budget visualization
          </Text>
        </View>
      );
    }
  };

  return (
    <View style={styles.container}>
      
      {/* Chart Display Area */}
      <View style={styles.chartContainer}>
        {isValidData ? renderChart() : renderEmptyState()}
      </View>
      
      {/* Legend Display */}
      {renderLegend()}
      
    </View>
  );
};

/**
 * StyleSheet: Creating Wedding-Themed Chart Aesthetics
 * 
 * Chart styling requires balancing data visualization best practices with
 * wedding celebration aesthetics. The colors should clearly distinguish
 * different budget categories while feeling appropriate for romantic
 * celebration planning contexts.
 * 
 * The layout creates comfortable spacing around charts and legends while
 * ensuring the interface remains accessible on various device sizes.
 */
const styles = StyleSheet.create({
  // Main container for chart and legend
  container: {
    alignItems: 'center',
    marginVertical: 8,
  },
  
  // Chart display area
  chartContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  // Chart styling with wedding theme integration
  chartStyle: {
    borderRadius: 12,
  },
  
  // Legend container with wedding-appropriate styling
  legendContainer: {
    marginTop: 20,
    paddingHorizontal: 16,
    maxWidth: 320,
  },
  
  legendTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
    textAlign: 'center',
  },
  
  // Individual legend item layout
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  
  legendColorDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  
  legendText: {
    fontSize: 14,
    color: '#333333',
    flex: 1,
  },
  
  legendPercentage: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },
  
  // Empty state styling
  emptyStateContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    borderStyle: 'dashed',
  },
  
  emptyStateIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  
  emptyStateText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333333',
    marginBottom: 4,
  },
  
  emptyStateSubtext: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  
  // Error state styling
  errorContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#FFEBEE',
  },
  
  errorText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#FF6B6B',
    marginBottom: 4,
  },
  
  errorSubtext: {
    fontSize: 12,
    color: '#999999',
  },
});

export default BudgetChart;