import React from 'react';
import { View, Text, Pressable, StyleSheet, ImageBackground } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Babuino from './Babuino';
import Sagui from './Sagui';

const Stack = createNativeStackNavigator();

const TelaInicial = ({ navigation }) => {
  return (
    <ImageBackground
      source={require('./assets/mata.jpg')}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Adiciona um overlay escuro sobre a imagem */}
      <View style={styles.overlay} />
      <Text style={styles.title}>Escolha um primata:</Text>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Babuino')}>
        <Text style={styles.buttonText}>Babuino</Text>
      </Pressable>
      <Pressable style={styles.button} onPress={() => navigation.navigate('Sagui')}>
        <Text style={styles.buttonText}>Sagui</Text>
      </Pressable>
    </ImageBackground>
  );
};

const Home = () => {
  return (
    
    <Stack.Navigator>
      <Stack.Screen
        name="Tela Inicial"
        component={TelaInicial}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Babuino"
        component={Babuino}
        options={{ headerShown: true, title: 'Babuino' }}
      />
      <Stack.Screen
        name="Sagui"
        component={Sagui}
        options={{ headerShown: true, title: 'Sagui' }} 
      />
    </Stack.Navigator>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)', // <=== Escurece a imagem
    zIndex: 1,
  },
  title: {
    fontSize: 22,
    marginBottom: 30,
    fontWeight: 'bold',
    color: '#fff', 
    textShadowColor: '#000',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    zIndex: 2,
  },
  button: {
    backgroundColor: '#3cb13cff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
    marginBottom: 15,
    zIndex: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    zIndex: 2,
  },
});

export default Home;