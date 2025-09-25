import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ServicesScreen from '../screens/ServicesScreen';
import PlanScreen from '../screens/PlanScreen';
import BudgetScreen from '../screens/BudgetScreen';

const Tab = createBottomTabNavigator();

const weddingColors = {
  primary: '#F8BBD9',
  gold: '#FFD700',
  white: '#FFFFFF',
  lightGray: '#F5F5F5',
  darkGray: '#666666',
  textDark: '#333333',
};

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = focused ? 'home' : 'home-outline';
              break;
            case 'Services':
              iconName = focused ? 'search' : 'search-outline';
              break;
            case 'Plan':
              iconName = focused ? 'calendar' : 'calendar-outline';
              break;
            case 'Budget':
              iconName = focused ? 'card' : 'card-outline';
              break;
            default:
              iconName = 'help-circle-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: weddingColors.primary,
        tabBarInactiveTintColor: weddingColors.darkGray,
        tabBarStyle: {
          backgroundColor: weddingColors.white,
          borderTopWidth: 1,
          borderTopColor: weddingColors.lightGray,
          paddingTop: 8,
          paddingBottom: 8,
          height: 70,
          elevation: 10,
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 2,
          fontFamily: 'System',
        },
        headerStyle: {
          backgroundColor: weddingColors.white,
          borderBottomWidth: 1,
          borderBottomColor: weddingColors.lightGray,
          elevation: 2,
          shadowOpacity: 0.1,
        },
        headerTitleStyle: {
          fontSize: 18,
          fontWeight: '600',
          color: weddingColors.textDark,
          fontFamily: 'System',
        },
        headerTintColor: weddingColors.primary,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ title: 'My Wedding', headerTitle: 'Wedding Dashboard' }} />
      <Tab.Screen name="Services" component={ServicesScreen} options={{ title: 'Services', headerTitle: 'Wedding Services' }} />
      <Tab.Screen name="Plan" component={PlanScreen} options={{ title: 'Plan', headerTitle: 'Wedding Planning' }} />
      <Tab.Screen name="Budget" component={BudgetScreen} options={{ title: 'Budget', headerTitle: 'Wedding Budget' }} />
    </Tab.Navigator>
  );
};

export default TabNavigator;
