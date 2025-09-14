import React, { useState } from 'react';
import { StyleSheet, Text, SafeAreaView, Platform, Image } from 'react-native';
import { Button, TextInput, Surface } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialIcons } from '@expo/vector-icons';

import Home from './components/Home';
import Curiosidades from './components/Curiosidades';
import Criadores from './components/Criadores';

const Tab = createBottomTabNavigator();

export default function App() {
  return(
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            if (route.name === 'Geral') {
              return <Ionicons name="home" size={size} color={color} />;
            } else if (route.name === 'Curiosidades') {
              return <MaterialIcons name="help-outline" size={size} color={color} />;
            } else if (route.name === 'Criadores') {
              return <Ionicons name="people" size={size} color={color} />;
            }
          },
          tabBarActiveTintColor: 'green',   // <=== Ícone verde quando ativo
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen 
        name="Geral" 
        component={Home} 
         options={{ headerShown: false }}
        />

        <Tab.Screen 
        name="Curiosidades" 
        component={Curiosidades}  
        options={{ headerShown: false }}
        />

        <Tab.Screen 
        name="Criadores" 
        component={Criadores} 
         options={{ headerShown: false }}
        />

      </Tab.Navigator>
    </NavigationContainer>
  );
  
}

const styles = StyleSheet.create({
  surface: {
    flex: 1,
    backgroundColor: '#e8f5e9',
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
    alignItems: 'center',
  },
  title: {
    color: '#007100',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  text: {
    color: '#007100',
    fontSize: 14,
    fontWeight: 'bold',
  },
  input: {
    width: 200,
    marginVertical: 12,
    backgroundColor: '#fff',
  },
  image: {
    width: 200,
    height: 200,
    backgroundColor: '#fff',
    marginVertical: 16,
    borderRadius: 12,
  },
  button: {
    marginVertical: 6,
    width: 200,
    
  },
  errorText: {
    color: '#ff0000',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 4,
  },
});