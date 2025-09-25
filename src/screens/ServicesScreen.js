
import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { WeddingContext } from '../context/WeddingContext';

import { vendors } from '../data/vendors';
import ServiceCard from '../components/wedding/ServiceCard';

const ServicesScreen = () => {
  const [selectedCity, setSelectedCity] = useState('All');
  const [filteredServices, setFilteredServices] = useState(vendors);
  const { weddingData, updateWeddingData } = useContext(WeddingContext);

  const cityOptions = ['All', 'Jerusalem', 'Al-Eizariya', 'Al-Ram', 'Hebron', 'Bethlehem', 'Beit Jala'];

  useEffect(() => {
    if (selectedCity === 'All') setFilteredServices(vendors);
    else setFilteredServices(vendors.filter(v => v.location === selectedCity));
  }, [selectedCity]);

  const isServiceSelected = (serviceId) => {
    const current = weddingData?.selectedServices || [];
    return current.some(s => s.id === serviceId);
  };

  const handleAddToPlan = (service) => {
    const current = weddingData?.selectedServices || [];
    const exists = current.some(s => s.id === service.id);
    if (exists) {
      console.log(`${service.name} is already in your wedding plan.`);
      return;
    }
    updateWeddingData({ selectedServices: [...current, service] });
    console.log(`Added ${service.name} to your wedding plan!`);
  };

  const renderCityFilters = () => (
    <View style={styles.filterContainer}>
      <Text style={styles.filterTitle}>Filter by City:</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterScrollContent}>
        {cityOptions.map(city => (
          <TouchableOpacity
            key={city}
            style={[styles.filterButton, selectedCity === city && styles.selectedFilterButton]}
            onPress={() => setSelectedCity(city)}
          >
            <Text style={[styles.filterButtonText, selectedCity === city && styles.selectedFilterButtonText]}>
              {city}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {renderCityFilters()}
      <ScrollView style={styles.servicesContainer} contentContainerStyle={styles.servicesContent} showsVerticalScrollIndicator={false}>
        <View style={styles.resultsHeader}>
          <Text style={styles.resultsTitle}>
            {selectedCity === 'All' ? 'All Wedding Services' : `Services in ${selectedCity}`}
          </Text>
          <Text style={styles.resultsCount}>{filteredServices.length} services available</Text>
        </View>

        {filteredServices.length > 0 ? (
          filteredServices.map(service => (
            <ServiceCard
              key={service.id}
              service={service}
              onAddToPlan={() => handleAddToPlan(service)}
              isSelected={isServiceSelected(service.id)}
              style={styles.serviceCard}
            />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateTitle}>No services found in {selectedCity}</Text>
            <Text style={styles.emptyStateDescription}>
              Try selecting a different city or browse all available services.
            </Text>
            <TouchableOpacity style={styles.showAllButton} onPress={() => setSelectedCity('All')}>
              <Text style={styles.showAllButtonText}>Show All Services</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  filterContainer: { backgroundColor: '#FFFFFF', paddingVertical: 16, paddingHorizontal: 20, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  filterTitle: { fontSize: 16, fontWeight: '600', color: '#333333', marginBottom: 12 },
  filterScrollContent: { paddingRight: 20 },
  filterButton: { backgroundColor: '#FFFFFF', borderWidth: 2, borderColor: '#F8BBD9', paddingVertical: 8, paddingHorizontal: 16, borderRadius: 20, marginRight: 12 },
  selectedFilterButton: { backgroundColor: '#F8BBD9' },
  filterButtonText: { fontSize: 14, color: '#F8BBD9', fontWeight: '500' },
  selectedFilterButtonText: { color: '#FFFFFF' },
  servicesContainer: { flex: 1 },
  servicesContent: { padding: 20 },
  resultsHeader: { marginBottom: 20 },
  resultsTitle: { fontSize: 20, fontWeight: '600', color: '#333333', marginBottom: 4 },
  resultsCount: { fontSize: 14, color: '#666666' },
  serviceCard: { marginBottom: 16 },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyStateTitle: { fontSize: 18, fontWeight: '600', color: '#333333', marginBottom: 8, textAlign: 'center' },
  emptyStateDescription: { fontSize: 14, color: '#666666', textAlign: 'center', marginBottom: 20, lineHeight: 20 },
  showAllButton: { backgroundColor: '#F8BBD9', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 8 },
  showAllButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '500' }
});

export default ServicesScreen;
