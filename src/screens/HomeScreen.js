import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const HomeScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Welcome to Farha!</Text>
      <Text style={styles.text}>This is your wedding dashboard.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10, color: '#F06292' },
  text: { fontSize: 16, color: '#333' },
});

export default HomeScreen;
