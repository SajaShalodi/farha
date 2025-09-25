import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

// Import our reusable foundation components
import Card from '../common/Card';
import Button from '../common/Button';

/**
 * ServiceCard Component: The Window Into Wedding Possibilities
 * 
 * EDUCATIONAL CONCEPT: How does this component demonstrate composition patterns?
 * 
 * Notice how this component builds on our foundation components (Card and Button)
 * rather than recreating their functionality. This demonstrates the "composition
 * pattern" - one of the most powerful concepts in React development.
 * 
 * Instead of building a completely new card from scratch, we use our existing
 * Card component as the foundation and add wedding-specific content and behavior.
 * This approach provides several crucial benefits:
 * 
 * 1. **Consistency**: All cards throughout your app behave the same way
 * 2. **Maintainability**: Updates to Card component improve all cards automatically
 * 3. **Reusability**: ServiceCard focuses only on wedding-specific concerns
 * 4. **Testing**: Each component has clear, focused responsibilities
 * 5. **Performance**: Shared components are optimized once, benefit everywhere
 * 
 * In wedding planning, ServiceCard needs to help couples quickly evaluate vendors
 * while feeling excited about possibilities rather than overwhelmed by choices.
 * The information hierarchy (name, price, location, action) mirrors how couples
 * naturally evaluate vendors - starting with basic information and moving toward
 * decision-making actions.
 * 
 * This component transforms vendor browsing from overwhelming directory scanning
 * into focused, confident decision-making conversations.
 */
const ServiceCard = ({
  service,
  onAddToPlan,
  onPress,
  isSelected = false,
  showImage = true,
  style,
  ...otherProps
}) => {
  
  /**
   * Price Formatting for Display
   * 
   * Wedding vendor pricing often comes in various formats - some include
   * currency symbols, others don't, some have decimals, others are whole
   * numbers. This function normalizes price display for consistent user
   * experience while handling data inconsistencies gracefully.
   * 
   * The formatted price becomes part of the decision-making information
   * couples use to evaluate vendors, so clarity and consistency are crucial.
   */
  const formatPrice = (price) => {
    if (!price) return 'Contact for pricing';
    
    // Handle various price formats from vendor data
    if (typeof price === 'string') {
      // If it already includes currency symbol, return as-is
      if (price.includes('$')) return price;
      
      // Otherwise, parse and format
      const numericPrice = parseFloat(price.replace(/[^0-9.-]+/g, ''));
      if (!isNaN(numericPrice)) {
        return `$${numericPrice.toLocaleString()}`;
      }
    }
    
    if (typeof price === 'number') {
      return `$${price.toLocaleString()}`;
    }
    
    return 'Contact for pricing';
  };

  /**
   * Location Display with Cultural Context
   * 
   * For Palestinian wedding planning, location carries both practical and
   * cultural significance. Vendors who understand local customs, can navigate
   * venue requirements, and are familiar with community expectations provide
   * value beyond their core services.
   * 
   * The location display acknowledges this cultural context while providing
   * practical information couples need for logistics planning.
   */
  const displayLocation = service.location || 'Location TBD';

  /**
   * Selection State Messaging
   * 
   * The button text and appearance change based on whether couples have
   * already added this service to their plan. This prevents confusion
   * about what's already been selected while providing clear next steps
   * for services they're still considering.
   * 
   * The visual feedback builds confidence in the planning process by
   * showing clear progress and preventing duplicate selections.
   */
  const getButtonProps = () => {
    if (isSelected) {
      return {
        title: '✓ Added to Plan',
        variant: 'outline',
        disabled: true,
      };
    } else {
      return {
        title: 'Add to Plan',
        variant: 'primary',
        onPress: () => onAddToPlan(service),
      };
    }
  };

  const buttonProps = getButtonProps();

  return (
    <Card
      style={[styles.cardContainer, style]}
      onPress={onPress} // Allow tapping entire card for details view
      {...otherProps}
    >
      
      {/* Service Image (Optional) */}
      {showImage && service.image && (
        <View style={styles.imageContainer}>
          <Image 
            source={{ uri: service.image }} 
            style={styles.serviceImage}
            resizeMode="cover"
          />
        </View>
      )}
      
      {/* Service Information */}
      <View style={styles.contentContainer}>
        
        {/* Service Name and Category */}
        <View style={styles.headerSection}>
          <Text style={styles.serviceName} numberOfLines={2}>
            {service.name}
          </Text>
          
          {service.category && (
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>
                {service.category}
              </Text>
            </View>
          )}
        </View>
        
        {/* Price and Location Information */}
        <View style={styles.detailsSection}>
          
          {/* Price Display */}
          <View style={styles.detailRow}>
            <Ionicons name="pricetag-outline" size={16} color="#666666" />
            <Text style={styles.priceText}>
              {formatPrice(service.price)}
            </Text>
          </View>
          
          {/* Location Display */}
          <View style={styles.detailRow}>
            <Ionicons name="location-outline" size={16} color="#666666" />
            <Text style={styles.locationText} numberOfLines={1}>
              {displayLocation}
            </Text>
          </View>
          
          {/* Rating Display (if available) */}
          {service.rating && (
            <View style={styles.detailRow}>
              <Ionicons name="star" size={16} color="#FFD700" />
              <Text style={styles.ratingText}>
                {service.rating} ({service.reviewCount || 0} reviews)
              </Text>
            </View>
          )}
          
        </View>
        
        {/* Action Button */}
        <View style={styles.actionSection}>
          <Button
            {...buttonProps}
            style={[
              styles.actionButton,
              isSelected && styles.selectedActionButton
            ]}
          />
        </View>
        
      </View>
    </Card>
  );
};

/**
 * StyleSheet: Creating Wedding Service Presentation Aesthetics
 * 
 * ServiceCard styling balances several priorities - vendor information needs
 * to be clearly readable for decision-making, while the overall presentation
 * should feel appropriate for wedding celebration planning.
 * 
 * The layout creates a natural reading flow from service name to price to
 * location to action, mirroring how couples naturally evaluate vendors.
 * Wedding theme colors maintain celebration context while ensuring
 * important information remains prominent and accessible.
 */
const styles = StyleSheet.create({
  // Card container with wedding-appropriate spacing
  cardContainer: {
    padding: 16,
    marginVertical: 6,
  },
  
  // Image container for vendor portfolio display
  imageContainer: {
    marginBottom: 12,
    borderRadius: 8,
    overflow: 'hidden',
  },
  
  serviceImage: {
    width: '100%',
    height: 120,
    backgroundColor: '#F0F0F0', // Placeholder background while loading
  },
  
  // Main content organization
  contentContainer: {
    gap: 12,
  },
  
  // Header section with name and category
  headerSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  
  serviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    flex: 1, // Allows name to expand while making room for category badge
  },
  
  // Category badge for service type identification
  categoryBadge: {
    backgroundColor: '#F8BBD9',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  
  categoryText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  
  // Details section for price, location, rating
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
    flex: 1, // Prevents text from pushing other elements
  },
  
  ratingText: {
    fontSize: 14,
    color: '#666666',
  },
  
  // Action section for add to plan functionality
  actionSection: {
    marginTop: 4,
  },
  
  actionButton: {
    paddingVertical: 10, // Slightly smaller than default for card context
  },
  
  selectedActionButton: {
    backgroundColor: '#E8F5E8', // Light green background for selected state
  },
});

export default ServiceCard;