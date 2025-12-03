import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

import HomeScreen from '../screens/HomeScreen';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: true,
        drawerType: 'slide',
        drawerActiveTintColor: '#007AFF',
        drawerInactiveTintColor: '#666',
        drawerLabelStyle: {
          fontSize: 16,
          fontWeight: '500',
          marginLeft: -20,
        },
        drawerStyle: {
          backgroundColor: '#f8f9fa',
          width: 280,
        },
        headerStyle: {
          backgroundColor: '#007AFF',
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
          fontSize: 20,
        },
      }}
    >
      <Drawer.Screen 
        name="Accueil" 
        component={HomeScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
          headerTitle: 'Tableau de bord',
        }}
      />
      <Drawer.Screen 
        name="Profil" 
        component={ProfileScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
          headerTitle: 'Mon profil',
        }}
      />
      <Drawer.Screen 
        name="Paramètres" 
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
          headerTitle: 'Paramètres',
        }}
      />
      <Drawer.Screen 
        name="Messages" 
        component={HomeScreen} // Remplacez par votre composant MessagesScreen
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="mail" size={size} color={color} />
          ),
          headerTitle: 'Messages',
        }}
      />
      <Drawer.Screen 
        name="Notifications" 
        component={ProfileScreen} // Remplacez par votre composant NotificationsScreen
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="notifications" size={size} color={color} />
          ),
          headerTitle: 'Notifications',
        }}
      />
      <Drawer.Screen 
        name="Aide" 
        component={SettingsScreen} // Remplacez par votre composant HelpScreen
        options={{
          drawerIcon: ({ color, size }) => (
            <MaterialIcons name="help" size={size} color={color} />
          ),
          headerTitle: 'Aide & Support',
        }}
      />
    </Drawer.Navigator>
  );
}