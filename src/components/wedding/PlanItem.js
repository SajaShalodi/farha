import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import our foundation components
import Card from '../common/Card';
import Modal from '../common/Modal';

/**
 * PlanItem Component: Managing Committed Wedding Decisions
 * 
 * EDUCATIONAL CONCEPT: How does PlanItem represent a different user mindset?
 * 
 * Think about the psychological difference between browsing potential vendors
 * (ServiceCard) versus managing vendors you've already selected (PlanItem).
 * When couples are browsing, they're in exploration mode - open to possibilities,
 * comparing options, imagining their celebration. When they're reviewing their
 * plan, they're in management mode - confirming decisions, understanding costs,
 * and making adjustments.
 * 
 * This mindset shift requires different interface design approaches:
 * 
 * ServiceCard: Optimized for discovery and excitement
 * - Emphasizes visual appeal and possibility
 * - Encourages exploration and "adding to cart" behavior
 * - Shows enough information to generate interest
 * 
 * PlanItem: Optimized for management and control
 * - Emphasizes practical information and cost tracking
 * - Enables careful review and thoughtful adjustment
 * - Shows complete information for confident decision-making
 * 
 * This component demonstrates how the same basic information (service name,
 * price, details) can be presented differently based on user context and goals.
 * The composition pattern allows us to reuse Card and Modal components while
 * creating an interface specifically designed for plan management psychology.
 * 
 * The removal functionality acknowledges that wedding planning involves
 * continuous refinement - couples discover new options, budgets change,
 * priorities evolve, and good planning tools support this natural evolution.
 */
const PlanItem = ({
  service,
  onRemove,
  onPress,
  showRemoveButton = true,
  style,
  ...otherProps
}) => {
  
  /**
   * Removal Confirmation State Management
   * 
   * Removing services from wedding plans is a significant decision that
   * affects budgets, timelines, and coordination with other vendors.
   * The confirmation modal prevents accidental removals while respecting
   * that couples need flexibility to adjust their plans.
   * 
   * This pattern demonstrates how to handle "destructive actions" in user
   * interfaces - actions that can't be easily undone and have significant
   * consequences for user progress or data.
   */
  const [showRemoveModal, setShowRemoveModal] = useState(false);

  /**
   * Price Formatting for Plan Management Context
   * 
   * In the plan management context, price formatting focuses on accuracy
   * and clarity for budget calculations rather than marketing appeal.
   * Couples need precise financial information to track spending and
   * make informed adjustment decisions.
   * 
   * This represents the same data as ServiceCard pricing, but formatted
   * for the management mindset rather than the discovery mindset.
   */
  const formatPrice = (price) => {
    if (!price) return 'Price TBD';
    
    if (typeof price === 'string') {
      const numericPrice = parseFloat(price.replace(/[^0-9.-]+/g, ''));
      if (!isNaN(numericPrice)) {
        return `$${numericPrice.toLocaleString('en-US', { 
          minimumFractionDigits: 0,
          maximumFractionDigits: 0 
        })}`;
      }
    }
    
    if (typeof price === 'number') {
      return `$${price.toLocaleString('en-US', { 
        minimumFractionDigits: 0,
        maximumFractionDigits: 0 
      })}`;
    }
    
    return 'Price TBD';
  };

  /**
   * Service Status Display
   * 
   * This function could be extended to show different status indicators
   * based on service booking status, payment status, or timeline position.
   * For now, it provides a foundation for more sophisticated plan
   * management features as your app grows.
   */
  const getServiceStatus = () => {
    // Future enhancement: return status based on service.status
    // Could show "Booked", "Pending", "Contacted", etc.
    return service.status || 'Selected';
  };

  /**
   * Removal Confirmation Handler
   * 
   * This function handles the complete removal flow - showing confirmation,
   * processing the removal, and providing user feedback. The confirmation
   * step acknowledges the significance of removing wedding vendors while
   * keeping the interface responsive to legitimate adjustment needs.
   */
  const handleRemoveConfirmation = () => {
    setShowRemoveModal(false);
    if (onRemove) {
      onRemove(service);
    }
  };

  return (
    <>
      <Card
        style={[styles.cardContainer, style]}
        onPress={onPress} // Allow tapping for detailed view or editing
        {...otherProps}
      >
        
        {/* Main Content Layout */}
        <View style={styles.contentContainer}>
          
          {/* Service Header Information */}
          <View style={styles.headerSection}>
            
            {/* Service Name and Status */}
            <View style={styles.serviceInfo}>
              <Text style={styles.serviceName} numberOfLines={2}>
                {service.name}
              </Text>
              
              {/* Status Indicator */}
              <View style={styles.statusContainer}>
                <View style={styles.statusIndicator} />
                <Text style={styles.statusText}>
                  {getServiceStatus()}
                </Text>
              </View>
            </View>
            
            {/* Remove Button */}
            {showRemoveButton && (
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => setShowRemoveModal(true)}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }} // Larger touch area
              >
                <Ionicons name="trash-outline" size={20} color="#FF6B6B" />
              </TouchableOpacity>
            )}
            
          </View>
          
          {/* Service Details */}
          <View style={styles.detailsSection}>
            
            {/* Price Information */}
            <View style={styles.detailRow}>
              <Ionicons name="pricetag-outline" size={16} color="#666666" />
              <Text style={styles.priceText}>
                {formatPrice(service.price)}
              </Text>
            </View>
            
            {/* Location Information */}
            {service.location && (
              <View style={styles.detailRow}>
                <Ionicons name="location-outline" size={16} color="#666666" />
                <Text style={styles.locationText}>
                  {service.location}
                </Text>
              </View>
            )}
            
            {/* Category Information */}
            {service.category && (
              <View style={styles.detailRow}>
                <Ionicons name="bookmark-outline" size={16} color="#666666" />
                <Text style={styles.categoryText}>
                  {service.category}
                </Text>
              </View>
            )}
            
            {/* Contact Information (if available) */}
            {service.contact && (
              <View style={styles.detailRow}>
                <Ionicons name="call-outline" size={16} color="#666666" />
                <Text style={styles.contactText}>
                  {service.contact}
                </Text>
              </View>
            )}
            
          </View>
          
        </View>
        
      </Card>

      {/* Removal Confirmation Modal */}
      <Modal
        visible={showRemoveModal}
        onClose={() => setShowRemoveModal(false)}
        title="Remove Service"
        onConfirm={handleRemoveConfirmation}
        onCancel={() => setShowRemoveModal(false)}
        confirmText="Remove"
        cancelText="Keep"
      >
        <Text style={styles.modalText}>
          Are you sure you want to remove <Text style={styles.modalServiceName}>
          {service.name}</Text> from your wedding plan?
        </Text>
        <Text style={styles.modalSubtext}>
          This will also remove the service cost from your budget calculations.
        </Text>
      </Modal>
    </>
  );
};

/**
 * StyleSheet: Creating Plan Management Aesthetics
 * 
 * PlanItem styling emphasizes clarity and functionality over visual appeal.
 * While ServiceCard needs to create excitement about possibilities, PlanItem
 * needs to provide clear information for confident management decisions.
 * 
 * The layout prioritizes practical information - price, location, contact
 * details - that couples need for vendor coordination and budget tracking.
 * Wedding theme colors maintain celebration context while ensuring
 * management tasks feel organized and professional.
 */
const styles = StyleSheet.create({
  // Card container optimized for plan management
  cardContainer: {
    padding: 16,
    marginVertical: 4,
  },
  
  // Main content organization
  contentContainer: {
    gap: 12,
  },
  
  // Header section with service info and remove button
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  
  // Service information container
  serviceInfo: {
    flex: 1,
    marginRight: 12,
  },
  
  serviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 6,
  },
  
  // Status display for service management
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  
  statusIndicator: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4CAF50', // Green indicates selected/active
  },
  
  statusText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  
  // Remove button styling
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF5F5', // Light red background
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FFEBEE',
  },
  
  // Details section for comprehensive service information
  detailsSection: {
    gap: 8,
  },
  
  // Individual detail row styling
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  
  priceText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
  },
  
  locationText: {
    fontSize: 14,
    color: '#666666',
  },
  
  categoryText: {
    fontSize: 14,
    color: '#666666',
  },
  
  contactText: {
    fontSize: 14,
    color: '#666666',
  },
  
  // Modal content styling
  modalText: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    marginBottom: 12,
  },
  
  modalServiceName: {
    fontWeight: '600',
    color: '#F8BBD9',
  },
  
  modalSubtext: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 20,
  },
});

export default PlanItem;