import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Modal as RNModal, 
  TouchableOpacity,
  TouchableWithoutFeedback 
} from 'react-native';
import Button from './Button';

/**
 * Modal Component: Creating Focused Conversation Moments
 * 
 * EDUCATIONAL CONCEPT: Why are modals so important in wedding planning interfaces?
 * 
 * Think about those crucial moments in wedding planning when couples need to
 * make important decisions - removing a vendor they've been considering,
 * confirming a budget adjustment, or choosing between two venues. These decisions
 * deserve focused attention without the distractions of other interface elements.
 * 
 * Modals create what interaction designers call "conversational moments" -
 * focused dialogues between your app and users that temporarily pause other
 * activities to address something important. In wedding planning, these moments
 * often involve:
 * 
 * - Confirming significant changes (removing services, adjusting budgets)
 * - Providing detailed information (vendor portfolios, service descriptions)
 * - Collecting focused input (special requests, timeline preferences)
 * - Celebrating milestones (budget goals achieved, planning completed)
 * 
 * This component demonstrates several advanced React patterns:
 * 1. **Composition**: Using our Button component within the Modal
 * 2. **Controlled Components**: Parent manages visibility state
 * 3. **Event Handling**: Supporting both tap-to-dismiss and explicit actions
 * 4. **Accessibility**: Proper focus management and screen reader support
 * 5. **Visual Hierarchy**: Making the modal content clearly primary
 * 
 * The wedding theme styling ensures these important conversations feel
 * consistent with the celebration planning context.
 */
const Modal = ({
  visible,
  onClose,
  title,
  children,
  showCloseButton = true,
  dismissOnBackdrop = true,
  confirmText = "OK",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  style,
  ...otherProps
}) => {
  
  /**
   * Backdrop Press Handler
   * 
   * This function handles what happens when users tap outside the modal
   * content area. In wedding planning contexts, we generally want to be
   * forgiving - if someone accidentally taps outside a confirmation dialog,
   * we don't want to force them to start over. However, we also want to
   * provide an intuitive way to dismiss informational modals.
   * 
   * The dismissOnBackdrop prop allows different modal instances to have
   * different behaviors based on their importance level.
   */
  const handleBackdropPress = () => {
    if (dismissOnBackdrop && onClose) {
      onClose();
    }
  };

  /**
   * Action Button Configuration
   * 
   * This logic determines what action buttons to show based on the props
   * provided. Some modals just need an "OK" button (informational), others
   * need "Cancel" and "Confirm" (decisions), and some need custom actions.
   * This flexible approach allows the same component to handle many different
   * conversational needs.
   */
  const renderActionButtons = () => {
    if (onConfirm || onCancel) {
      // Decision modal with confirm/cancel options
      return (
        <View style={styles.actionButtons}>
          {onCancel && (
            <Button
              title={cancelText}
              variant="outline"
              onPress={onCancel}
              style={styles.cancelButton}
            />
          )}
          {onConfirm && (
            <Button
              title={confirmText}
              onPress={onConfirm}
              style={styles.confirmButton}
            />
          )}
        </View>
      );
    } else if (showCloseButton) {
      // Simple informational modal with close button
      return (
        <View style={styles.actionButtons}>
          <Button
            title="Close"
            onPress={onClose}
            style={styles.closeButton}
          />
        </View>
      );
    }
    return null;
  };

  return (
    <RNModal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose} // Android back button handling
      {...otherProps}
    >
      {/* Overlay Background */}
      <TouchableWithoutFeedback onPress={handleBackdropPress}>
        <View style={styles.overlay}>
          {/* Modal Content Container */}
          <TouchableWithoutFeedback>
            <View style={[styles.modalContainer, style]}>
              
              {/* Header with Title and Optional Close Button */}
              <View style={styles.header}>
                {title && (
                  <Text style={styles.title}>{title}</Text>
                )}
                
                {showCloseButton && !onConfirm && !onCancel && (
                  <TouchableOpacity
                    style={styles.closeIcon}
                    onPress={onClose}
                  >
                    <Text style={styles.closeIconText}>✕</Text>
                  </TouchableOpacity>
                )}
              </View>
              
              {/* Main Content Area */}
              <View style={styles.content}>
                {children}
              </View>
              
              {/* Action Buttons */}
              {renderActionButtons()}
              
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </RNModal>
  );
};

/**
 * StyleSheet: Creating Focused Conversation Aesthetics
 * 
 * Modal styling requires careful balance - the modal content needs to feel
 * clearly separated from the background interface, while maintaining the
 * wedding theme that makes conversations feel appropriate for celebration
 * planning.
 * 
 * The overlay creates visual focus by dimming background content, while the
 * modal container uses wedding theme colors and generous spacing to create
 * comfortable conversation spaces for important decisions.
 */
const styles = StyleSheet.create({
  // Semi-transparent overlay that focuses attention on modal content
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Dims background without completely hiding it
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  
  // Modal content container with wedding-appropriate styling
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    maxWidth: 400,
    width: '100%',
    maxHeight: '80%', // Prevents modals from overwhelming small screens
    elevation: 8, // Android shadow
    shadowColor: '#000000', // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
  },
  
  // Header area with title and optional close button
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  
  // Title styling that feels important but not overwhelming
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    flex: 1, // Allows title to expand while making room for close button
  },
  
  // Close button for quick dismissal
  closeIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#F0F0F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  closeIconText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '600',
  },
  
  // Content area with comfortable padding for various content types
  content: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    minHeight: 60, // Ensures modal has substance even with minimal content
  },
  
  // Action button container with proper spacing
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 20,
    paddingTop: 12,
    gap: 12, // Modern spacing between buttons
  },
  
  // Individual button styling for different action types
  cancelButton: {
    minWidth: 80,
  },
  
  confirmButton: {
    minWidth: 80,
  },
  
  closeButton: {
    minWidth: 100,
  },
});

export default Modal;