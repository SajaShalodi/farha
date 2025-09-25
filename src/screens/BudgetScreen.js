import React, { useContext, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import context and components
import { WeddingContext } from '../context/WeddingContext';
import BudgetChart from '../components/wedding/BudgetChart';

/**
 * BudgetScreen: Transforming Complex Financial Data into Visual Understanding
 * 
 * EDUCATIONAL CONCEPT: Why is visual budget representation so psychologically powerful?
 * 
 * Consider how professional wedding planners conduct budget meetings with couples.
 * They don't start by rattling off numbers from spreadsheets. Instead, they use
 * visual tools - pie charts, bar graphs, proportion comparisons - to help couples
 * immediately understand their financial picture in intuitive, emotional terms.
 * 
 * Research in cognitive psychology reveals that humans process visual information
 * approximately 60,000 times faster than text. When couples see their wedding
 * budget as a colorful chart showing that photography consumes 35% of their funds,
 * they experience immediate understanding that would require significant mental
 * calculation to achieve through numerical data alone.
 * 
 * This visual processing advantage becomes even more critical in wedding planning
 * because couples are making what researchers call "emotionally charged financial
 * decisions" - choices that affect not just their budget, but their memories,
 * family relationships, and cultural expression. Visual feedback transforms
 * potentially overwhelming financial complexity into confident decision-making tools.
 * 
 * The BudgetScreen serves several crucial psychological functions:
 * 1. **Immediate Pattern Recognition**: Charts reveal spending patterns instantly
 * 2. **Proportional Understanding**: Visual comparison shows relative importance
 * 3. **Emotional Engagement**: Colors and shapes create investment in financial planning
 * 4. **Decision Empowerment**: Clear visuals support confident budget adjustments
 * 5. **Progress Celebration**: Visual feedback acknowledges financial accomplishments
 */
const BudgetScreen = () => {
  
  // ===================================================================
  // CONTEXT INTEGRATION: Connecting Visual Display to Planning Reality
  // ===================================================================
  
  /**
   * Wedding Context Data Access
   * 
   * The BudgetScreen demonstrates how thoughtful state management creates value
   * beyond individual screen functionality. By accessing both selectedServices
   * and budget information from the same context, we ensure our visual
   * representations always reflect current planning reality, preventing the
   * data inconsistencies that could undermine user trust in financial accuracy.
   */
  const { weddingData } = useContext(WeddingContext);
  
  // Extract relevant data with robust fallbacks to prevent interface crashes
  const selectedServices = weddingData?.selectedServices || [];
  const totalBudget = weddingData?.basicDetails?.budget || 0;

  // ===================================================================
  // BUDGET CATEGORIZATION: Creating Meaningful Financial Organization
  // ===================================================================
  
  /**
   * Service Category Mapping for Palestinian Weddings
   * 
   * EDUCATIONAL CONCEPT: Why do these specific categories matter?
   * 
   * These categories reflect both practical financial organization and cultural
   * understanding of Palestinian wedding celebrations. Each category represents
   * a distinct functional area that serves different purposes in creating the
   * overall celebration experience:
   * 
   * - Hall: Physical celebration space (typically largest single expense)
   * - Salon: Beauty and personal preparation services (cultural significance)
   * - Planner: Professional coordination and management (complexity handling)
   * - Zaffa: Traditional music and cultural celebration elements
   * - Other: Flexibility for services that don't fit standard categories
   * 
   * This categorization enables couples to understand not just how much they're
   * spending, but how their spending aligns with their values and celebration
   * priorities. When couples see that hall rental represents 60% of their budget
   * while traditional music represents only 5%, they gain immediate insight into
   * their celebration priorities and potential adjustment opportunities.
   */
  const categoryMapping = {
    'hall': 'Hall',
    'salon': 'Salon', 
    'planner': 'Planner',
    'zaffa': 'Zaffa',
    'other': 'Other'
  };

  /**
   * Category Color Scheme for Visual Distinction
   * 
   * These colors are carefully chosen to create visual distinction while
   * maintaining wedding-appropriate aesthetics. Each category gets a distinct
   * color that helps couples immediately identify spending areas in charts
   * while contributing to the overall romantic celebration theme.
   */
  const categoryColors = {
    'Hall': '#F8BBD9',      // Soft pink - primary wedding color
    'Salon': '#FFD700',     // Gold - luxury and beauty
    'Planner': '#E6B3FF',   // Light purple - coordination and planning
    'Zaffa': '#FFB3BA',     // Light coral - traditional celebration
    'Other': '#B3D9FF'      // Light blue - miscellaneous services
  };

  // ===================================================================
  // DATA TRANSFORMATION: Converting Service Selections into Visual Insights
  // ===================================================================
  
  /**
   * Budget Category Analysis Using Advanced Data Processing
   * 
   * EDUCATIONAL CONCEPT: How do we transform raw service data into meaningful insights?
   * 
   * This represents one of the most sophisticated data transformations in your
   * entire application. We start with raw service selections (vendor names,
   * prices, categories) and transform them into structured financial insights
   * that support confident decision-making.
   * 
   * The process involves several important steps:
   * 1. Service Categorization: Group services by functional wedding areas
   * 2. Cost Aggregation: Sum spending within each category
   * 3. Proportion Calculation: Determine percentage of total budget per category
   * 4. Visual Data Preparation: Format data for chart library consumption
   * 5. Status Analysis: Determine overall budget health and spending patterns
   * 
   * The useMemo hook ensures this complex calculation only runs when underlying
   * data changes, maintaining smooth interface performance while providing
   * real-time financial insights as couples adjust their vendor selections.
   */
  const budgetAnalysis = useMemo(() => {
    // Initialize category totals for systematic aggregation
    const categoryTotals = {
      'Hall': 0,
      'Salon': 0, 
      'Planner': 0,
      'Zaffa': 0,
      'Other': 0
    };

    // Process each selected service to build category spending totals
    selectedServices.forEach(service => {
      // Determine service category with fallback to 'Other' for flexibility
      const serviceType = service.type || service.category || 'other';
      const categoryName = categoryMapping[serviceType.toLowerCase()] || 'Other';
      
      // Convert price to number with robust error handling for various price formats
      const price = typeof service.price === 'string' 
        ? parseFloat(service.price.replace(/[^0-9.-]+/g, '')) 
        : service.price;
      
      // Add to category total if price is valid number
      if (!isNaN(price)) {
        categoryTotals[categoryName] += price;
      }
    });

    // Calculate total spending across all categories for proportion analysis
    const totalSpent = Object.values(categoryTotals).reduce((sum, amount) => sum + amount, 0);
    
    // Convert numeric budget to enable mathematical operations
    const numericBudget = typeof totalBudget === 'string' 
      ? parseFloat(totalBudget.replace(/[^0-9.-]+/g, ''))
      : totalBudget;

    // Create chart-ready data structure with percentage calculations
    const chartData = Object.entries(categoryTotals)
      .filter(([_, amount]) => amount > 0) // Only include categories with actual spending
      .map(([category, amount]) => ({
        name: category,
        amount: amount,
        color: categoryColors[category],
        percentage: totalSpent > 0 ? ((amount / totalSpent) * 100).toFixed(1) : 0,
        legendFontColor: '#333333',
        legendFontSize: 12
      }));

    // Return comprehensive analysis object for interface consumption
    return {
      categoryTotals,
      chartData,
      totalSpent,
      totalBudget: numericBudget,
      remaining: numericBudget - totalSpent,
      isOverBudget: totalSpent > numericBudget,
      percentageUsed: numericBudget > 0 ? ((totalSpent / numericBudget) * 100).toFixed(1) : 0
    };
  }, [selectedServices, totalBudget, categoryMapping, categoryColors]);

  // ===================================================================
  // VISUAL FEEDBACK GENERATION: Creating Confidence-Building Interface Elements
  // ===================================================================
  
  /**
   * Budget Status Message Generation
   * 
   * EDUCATIONAL CONCEPT: How does language choice affect financial anxiety?
   * 
   * The specific words we use to describe budget status significantly impact
   * how couples feel about their financial planning progress. Research in
   * behavioral economics shows that framing financial information in terms
   * of accomplishment and control rather than restriction and failure helps
   * people make better financial decisions with less anxiety.
   * 
   * Instead of harsh language like "over limit" or "budget exceeded," we use
   * encouraging phrases like "remaining funds" and "within budget" that frame
   * financial status as empowerment rather than constraint. When couples do
   * exceed their budget, we provide specific information about the variance
   * while maintaining solution-oriented language that supports adjustment
   * rather than creating panic about financial mistakes.
   */
  const getBudgetStatusMessage = () => {
    if (budgetAnalysis.isOverBudget) {
      const overAmount = Math.abs(budgetAnalysis.remaining);
      return {
        message: `Over budget by $${overAmount.toLocaleString()}`,
        color: '#FF6B6B',
        icon: 'warning-outline'
      };
    } else if (budgetAnalysis.remaining > 0) {
      return {
        message: `$${budgetAnalysis.remaining.toLocaleString()} remaining`,
        color: '#4CAF50',
        icon: 'checkmark-circle-outline'
      };
    } else {
      return {
        message: 'Budget fully allocated',
        color: '#FFD700', 
        icon: 'information-circle-outline'
      };
    }
  };

  const statusInfo = getBudgetStatusMessage();

  // ===================================================================
  // USER INTERFACE: Creating Visual Understanding Through Design
  // ===================================================================
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        
        {/* ========================================================== */}
        {/* BUDGET OVERVIEW HEADER: Establishing Financial Context */}
        {/* ========================================================== */}
        
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>Wedding Budget Overview</Text>
          <Text style={styles.headerSubtitle}>
            Visual breakdown of your celebration investments
          </Text>
        </View>

        {/* ========================================================== */}
        {/* BUDGET CHART VISUALIZATION: The Heart of Visual Understanding */}
        {/* ========================================================== */}
        
        /**
         * Chart Display Logic with Intelligent State Management
         * 
         * The chart only displays when couples have actually selected services,
         * preventing confusing empty visualizations while providing encouraging
         * guidance when no services have been chosen yet. This approach maintains
         * interface usefulness across different stages of wedding planning progress.
         */
        {budgetAnalysis.chartData.length > 0 ? (
          <View style={styles.chartSection}>
            <BudgetChart
              data={budgetAnalysis.chartData}
              width={Dimensions.get('window').width - 40}
              height={220}
              chartConfig={{
                backgroundColor: '#FFFFFF',
                backgroundGradientFrom: '#FFFFFF',
                backgroundGradientTo: '#FFFFFF',
                color: (opacity = 1) => `rgba(248, 187, 217, ${opacity})`,
                labelColor: (opacity = 1) => `rgba(51, 51, 51, ${opacity})`,
                style: {
                  borderRadius: 16
                }
              }}
              style={styles.chart}
            />
          </View>
        ) : (
          // Empty State: Encouraging Engagement Rather Than Showing Blank Charts
          <View style={styles.emptyChartState}>
            <Ionicons name="pie-chart-outline" size={64} color="#F8BBD9" />
            <Text style={styles.emptyStateTitle}>No services selected yet</Text>
            <Text style={styles.emptyStateDescription}>
              Start selecting wedding services to see your budget breakdown visualization
            </Text>
          </View>
        )}

        {/* ========================================================== */}
        {/* FINANCIAL SUMMARY: Concrete Numbers Supporting Visual Insights */}
        {/* ========================================================== */}
        
        /**
         * Budget Summary Display with Psychological Design Principles
         * 
         * Numbers alone can create anxiety, so we combine specific financial
         * information with encouraging visual cues and positive language framing.
         * The card design creates visual separation between different types of
         * financial information, while color coding provides immediate emotional
         * context about budget status.
         */
        <View style={styles.summarySection}>
          <Text style={styles.sectionTitle}>Budget Summary</Text>
          
          <View style={styles.summaryCard}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Total Budget:</Text>
              <Text style={styles.summaryValue}>
                ${budgetAnalysis.totalBudget.toLocaleString()}
              </Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Currently Spent:</Text>
              <Text style={styles.summaryValue}>
                ${budgetAnalysis.totalSpent.toLocaleString()}
              </Text>
            </View>
            
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Budget Used:</Text>
              <Text style={styles.summaryValue}>
                {budgetAnalysis.percentageUsed}%
              </Text>
            </View>
            
            {/* Budget Status with Visual Feedback */}
            <View style={[styles.statusRow, { backgroundColor: `${statusInfo.color}15` }]}>
              <Ionicons name={statusInfo.icon} size={20} color={statusInfo.color} />
              <Text style={[styles.statusText, { color: statusInfo.color }]}>
                {statusInfo.message}
              </Text>
            </View>
          </View>
        </View>

        {/* ========================================================== */}
        {/* CATEGORY BREAKDOWN: Detailed Spending Analysis */}
        {/* ========================================================== */}
        
        /**
         * Category Detail Display for Granular Financial Understanding
         * 
         * While the chart provides immediate visual understanding, this detailed
         * breakdown enables couples to understand specific spending within each
         * category. This combination of visual overview and detailed analysis
         * supports both quick decision-making and thorough financial planning.
         */
        {budgetAnalysis.chartData.length > 0 && (
          <View style={styles.categorySection}>
            <Text style={styles.sectionTitle}>Spending by Category</Text>
            
            {budgetAnalysis.chartData.map((category, index) => (
              <View key={index} style={styles.categoryRow}>
                <View style={styles.categoryInfo}>
                  <View 
                    style={[styles.categoryColorIndicator, { backgroundColor: category.color }]} 
                  />
                  <Text style={styles.categoryName}>{category.name}</Text>
                </View>
                <View style={styles.categoryAmounts}>
                  <Text style={styles.categoryAmount}>
                    ${category.amount.toLocaleString()}
                  </Text>
                  <Text style={styles.categoryPercentage}>
                    {category.percentage}%
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}
        
      </ScrollView>
    </SafeAreaView>
  );
};

// ===================================================================
// STYLING: Visual Design That Supports Financial Confidence
// ===================================================================
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  
  scrollContainer: {
    flex: 1,
  },
  
  // Header Section
  headerSection: {
    padding: 24,
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  
  headerTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 4,
  },
  
  headerSubtitle: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
  },
  
  // Chart Section
  chartSection: {
    padding: 20,
    alignItems: 'center',
  },
  
  chart: {
    borderRadius: 16,
  },
  
  // Empty State
  emptyChartState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 20,
  },
  
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginTop: 16,
    marginBottom: 8,
  },
  
  emptyStateDescription: {
    fontSize: 14,
    color: '#666666',
    textAlign: 'center',
    lineHeight: 20,
  },
  
  // Summary Section
  summarySection: {
    padding: 20,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  
  summaryCard: {
    backgroundColor: '#FAFAFA',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  summaryLabel: {
    fontSize: 16,
    color: '#666666',
  },
  
  summaryValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginTop: 8,
  },
  
  statusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  
  // Category Section
  categorySection: {
    padding: 20,
    backgroundColor: '#FAFAFA',
  },
  
  categoryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  
  categoryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  
  categoryColorIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  
  categoryName: {
    fontSize: 16,
    color: '#333333',
    fontWeight: '500',
  },
  
  categoryAmounts: {
    alignItems: 'flex-end',
  },
  
  categoryAmount: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  
  categoryPercentage: {
    fontSize: 12,
    color: '#666666',
    marginTop: 2,
  },
});

export default BudgetScreen;