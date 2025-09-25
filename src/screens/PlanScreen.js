import React, { useContext, useMemo } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import context and components
import { WeddingContext } from '../context/WeddingContext';
import PlanItem from '../components/wedding/PlanItem';
import Button from '../components/common/Button';

/**
 * PlanScreen: The Financial Command Center of Wedding Planning
 * 
 * EDUCATIONAL CONCEPT: Why is budget visualization so psychologically important?
 * 
 * Wedding planning involves what psychologists call "temporal discounting" - couples
 * make individual vendor decisions over weeks or months, often losing track of how
 * these choices accumulate toward their total budget. Unlike daily spending where
 * impact is immediate, wedding costs build incrementally until suddenly couples
 * discover they're significantly over budget.
 * 
 * This screen serves several critical psychological functions:
 * 
 * 1. **Reality Testing**: Shows actual vs. planned spending in real-time
 * 2. **Progress Visualization**: Transforms abstract planning into concrete progress
 * 3. **Decision Empowerment**: Enables informed trade-offs through clear cost visibility
 * 4. **Anxiety Reduction**: Replaces budget uncertainty with transparent information
 * 5. **Collaboration Support**: Creates shareable financial overview for family discussions
 * 
 * Think of this as transforming a scattered collection of vendor receipts into
 * a comprehensive financial dashboard that guides confident decision-making.
 */
const PlanScreen = () => {
  
  // ===================================================================
  // CONTEXT ACCESS: Connecting to Global Wedding Planning State
  // ===================================================================
  
  /**
   * Wedding Context Integration
   * 
   * The PlanScreen serves as a financial aggregation point, pulling together
   * vendor selections made throughout the app into a comprehensive overview.
   * This integration demonstrates how thoughtful state management creates
   * value beyond individual screen functionality.
   * 
   * By accessing both selectedServices and budget from the same context,
   * we ensure budget calculations always reflect the current planning state,
   * preventing the data inconsistencies that often plague financial tracking.
   */
  const { weddingData, updateWeddingData } = useContext(WeddingContext);
  
  // Extract relevant data with safe fallbacks
  const selectedServices = weddingData?.selectedServices || [];
  const userBudget = weddingData?.basicDetails?.budget || 0;

  // ===================================================================
  // BUDGET CALCULATIONS: The Heart of Financial Planning
  // ===================================================================
  
  /**
   * Total Cost Calculation Using useMemo for Performance
   * 
   * EDUCATIONAL CONCEPT: Why do we use useMemo for financial calculations?
   * 
   * Budget calculations in wedding planning apps need to be both accurate and
   * performant. As couples add more services, recalculating totals on every
   * render becomes computationally expensive and could cause interface lag
   * during critical financial decision-making moments.
   * 
   * useMemo ensures we only recalculate the total when selectedServices
   * actually changes, not on every component re-render. This optimization
   * maintains smooth interface performance while ensuring calculations
   * are always current and accurate.
   * 
   * The reduce function aggregates individual service costs into a total,
   * handling potential data inconsistencies gracefully by defaulting to 0
   * for services without valid price information.
   */
  const totalCost = useMemo(() => {
    return selectedServices.reduce((total, service) => {
      // Convert price to number, handling different price formats
      const price = typeof service.price === 'string' 
        ? parseFloat(service.price.replace(/[^0-9.-]+/g, '')) 
        : service.price;
      
      // Add to total if price is valid, otherwise skip
      return total + (isNaN(price) ? 0 : price);
    }, 0);
  }, [selectedServices]);

  /**
   * Budget Status Analysis
   * 
   * EDUCATIONAL CONCEPT: Why is budget status more complex than simple comparison?
   * 
   * Wedding budget psychology research shows that couples experience different
   * stress levels based not just on whether they're over budget, but how far
   * over they are relative to their total budget. Being $100 over a $5000 budget
   * feels very different from being $100 over a $50000 budget.
   * 
   * We calculate both absolute difference and percentage variance to enable
   * nuanced feedback. This approach supports more sophisticated user interface
   * decisions, like showing different warning levels or providing contextual
   * advice based on the severity of budget variance.
   */
  const budgetStatus = useMemo(() => {
    const numericBudget = typeof userBudget === 'string' 
      ? parseFloat(userBudget.replace(/[^0-9.-]+/g, ''))
      : userBudget;
    
    const difference = totalCost - numericBudget;
    const percentageOver = numericBudget > 0 ? (difference / numericBudget) * 100 : 0;
    
    return {
      isOverBudget: difference > 0,
      difference: Math.abs(difference),
      percentageVariance: Math.abs(percentageOver),
      budget: numericBudget
    };
  }, [totalCost, userBudget]);

  // ===================================================================
  // SERVICE MANAGEMENT: Enabling Plan Adjustments
  // ===================================================================
  
  /**
   * Remove Service from Plan Handler
   * 
   * EDUCATIONAL CONCEPT: Why is removal functionality psychologically important?
   * 
   * Wedding planning involves continuous refinement as couples learn more about
   * costs, discover new options, or adjust priorities. The ability to remove
   * services without starting over creates what psychologists call "safe
   * experimentation" - couples can explore options knowing they can easily
   * make adjustments.
   * 
   * The confirmation dialog acknowledges that removing services is a significant
   * decision that affects both budget and planning progress. This friction
   * prevents accidental removals while respecting that couples need flexibility
   * to adapt their plans as circumstances change.
   */
  const handleRemoveService = (serviceToRemove) => {
    Alert.alert(
      'Remove Service',
      `Are you sure you want to remove ${serviceToRemove.name} from your wedding plan?`,
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => {
            // Filter out the selected service from the plan
            const updatedServices = selectedServices.filter(
              service => service.id !== serviceToRemove.id
            );
            
            // Update global wedding context
            updateWeddingData({
              selectedServices: updatedServices
            });
          },
        },
      ]
    );
  };

  // ===================================================================
  // COLLABORATION FEATURES: Supporting Family Decision-Making
  // ===================================================================
  
  /**
   * PDF Generation Placeholder
   * 
   * EDUCATIONAL CONCEPT: Why do couples need to share planning documents?
   * 
   * Palestinian wedding planning typically involves extended family members
   * who contribute financially, provide advice, or help coordinate celebration
   * elements. PDF generation enables couples to share professional-looking
   * planning summaries for family meetings, vendor discussions, or personal
   * record-keeping.
   * 
   * The PDF would include itemized service costs, budget comparison, and
   * vendor contact information, creating a comprehensive planning document
   * that facilitates informed family discussions and vendor coordination.
   */
  const handleDownloadPDF = () => {
    // TODO: Implement PDF generation using react-native-pdf or similar
    console.log('Generating wedding plan PDF...');
    Alert.alert(
      'PDF Generation',
      'Your wedding plan PDF will be ready shortly and saved to your device.',
      [{ text: 'OK' }]
    );
  };

  /**
   * Plan Sharing Placeholder
   * 
   * Digital plan sharing supports the collaborative nature of wedding planning
   * by enabling couples to easily communicate their current choices and budget
   * status with family members, wedding planners, or each other when making
   * decisions separately.
   */
  const handleSharePlan = () => {
    // TODO: Implement sharing using react-native-share
    console.log('Sharing wedding plan...');
    Alert.alert(
      'Share Plan',
      'Choose how you\'d like to share your wedding plan with family and friends.',
      [{ text: 'OK' }]
    );
  };

  // ===================================================================
  // USER INTERFACE: Creating Financial Clarity and Confidence
  // ===================================================================
  
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        
        {/* ========================================================== */}
        {/* PLANNING PROGRESS HEADER: Celebrating Accomplishment */}
        {/* ========================================================== */}
        
        /**
         * Progress Header
         * 
         * Wedding planning can feel overwhelming, so we begin the screen by
         * celebrating what couples have already accomplished. The header
         * creates positive framing before diving into financial details,
         * maintaining motivation and confidence in their planning process.
         */
        <View style={styles.headerSection}>
          <Text style={styles.headerTitle}>My Wedding Plan</Text>
          <Text style={styles.headerSubtitle}>
            {selectedServices.length} {selectedServices.length === 1 ? 'service' : 'services'} selected
          </Text>
        </View>

        {/* ========================================================== */}
        {/* SELECTED SERVICES: Itemized Planning Overview */}
        {/* ========================================================== */}
        
        /**
         * Services List Display
         * 
         * The itemized display serves both practical and psychological purposes.
         * Practically, couples can see exactly where their money is allocated.
         * Psychologically, the list creates a sense of concrete progress and
         * enables informed decision-making about potential adjustments.
         */
        <View style={styles.servicesSection}>
          <Text style={styles.sectionTitle}>Selected Services</Text>
          
          {selectedServices.length > 0 ? (
            selectedServices.map((service) => (
              <PlanItem
                key={service.id}
                service={service}
                onRemove={() => handleRemoveService(service)}
                style={styles.planItem}
              />
            ))
          ) : (
            // Empty State: Encouraging Action
            <View style={styles.emptyState}>
              <Ionicons name="list-outline" size={48} color="#F8BBD9" />
              <Text style={styles.emptyStateTitle}>No services selected yet</Text>
              <Text style={styles.emptyStateDescription}>
                Browse wedding services to start building your perfect celebration plan.
              </Text>
            </View>
          )}
        </View>

        {/* ========================================================== */}
        {/* BUDGET SUMMARY: Financial Reality Check */}
        {/* ========================================================== */}
        
        /**
         * Budget Comparison Display
         * 
         * EDUCATIONAL CONCEPT: How does visual design affect financial anxiety?
         * 
         * Budget information can create stress, so we use visual design to
         * provide clear information while maintaining encouraging context.
         * Green checkmarks celebrate staying within budget, while red warnings
         * communicate urgency without creating panic.
         * 
         * The specific language choices ("You're within budget!" vs "Budget
         * exceeded") frame financial status in terms of success and control
         * rather than failure and restriction.
         */
        {selectedServices.length > 0 && (
          <View style={styles.budgetSection}>
            <Text style={styles.sectionTitle}>Budget Overview</Text>
            
            <View style={styles.budgetCard}>
              <View style={styles.budgetRow}>
                <Text style={styles.budgetLabel}>Total Cost:</Text>
                <Text style={styles.totalCost}>
                  ${totalCost.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                </Text>
              </View>
              
              <View style={styles.budgetRow}>
                <Text style={styles.budgetLabel}>Your Budget:</Text>
                <Text style={styles.budgetAmount}>
                  ${budgetStatus.budget.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                </Text>
              </View>
              
              <View style={styles.budgetStatusRow}>
                <Ionicons 
                  name={budgetStatus.isOverBudget ? "warning" : "checkmark-circle"} 
                  size={20} 
                  color={budgetStatus.isOverBudget ? "#FF6B6B" : "#4CAF50"} 
                />
                <Text style={[
                  styles.budgetStatusText,
                  { color: budgetStatus.isOverBudget ? "#FF6B6B" : "#4CAF50" }
                ]}>
                  {budgetStatus.isOverBudget 
                    ? `Over budget by $${budgetStatus.difference.toLocaleString()}` 
                    : `Within budget! $${budgetStatus.difference.toLocaleString()} remaining`
                  }
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* ========================================================== */}
        {/* ACTION BUTTONS: Enabling Next Steps */}
        {/* ========================================================== */}
        
        /**
         * Collaboration and Documentation Actions
         * 
         * These buttons acknowledge that wedding planning extends beyond the
         * couple to include family members, vendors, and professional coordinators.
         * PDF and sharing functionality supports the collaborative nature of
         * wedding planning while providing professional documentation for
         * vendor discussions and family decision-making.
         */
        {selectedServices.length > 0 && (
          <View style={styles.actionsSection}>
            <Button
              title="Download PDF"
              onPress={handleDownloadPDF}
              style={styles.actionButton}
              textStyle={styles.actionButtonText}
              leftIcon={<Ionicons name="download-outline" size={20} color="#FFFFFF" />}
            />
            
            <Button
              title="Share Plan"
              onPress={handleSharePlan}
              style={[styles.actionButton, styles.shareButton]}
              textStyle={styles.actionButtonText}
              leftIcon={<Ionicons name="share-outline" size={20} color="#FFFFFF" />}
            />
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
  
  // Header Styling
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
  },
  
  // Section Styling
  servicesSection: {
    padding: 20,
  },
  
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  
  planItem: {
    marginBottom: 12,
  },
  
  // Empty State
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  
  emptyStateTitle: {
    fontSize: 16,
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
  
  // Budget Section
  budgetSection: {
    padding: 20,
    backgroundColor: '#FAFAFA',
  },
  
  budgetCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  
  budgetLabel: {
    fontSize: 16,
    color: '#666666',
  },
  
  totalCost: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
  },
  
  budgetAmount: {
    fontSize: 16,
    color: '#333333',
  },
  
  budgetStatusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },
  
  budgetStatusText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  
  // Actions Section
  actionsSection: {
    padding: 20,
    gap: 12,
  },
  
  actionButton: {
    backgroundColor: '#F8BBD9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 8,
    gap: 8,
  },
  
  shareButton: {
    backgroundColor: '#FFD700',
  },
  
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
});

export default PlanScreen;