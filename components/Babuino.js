import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
  Image,
  FlatList,
} from 'react-native';
import { Appbar, Text, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';

export default Babuino = () => {
  const navigation = useNavigation();
  const theme = useTheme();
  const [input, setInput] = useState('');

  const curiosidades = [
    { id: '1', texto: 'Babuínos são primatas muito sociais que vivem em grandes grupos.' },
    { id: '2', texto: 'Eles se comunicam através de expressões faciais e vocalizações.' },
    { id: '3', texto: 'Habitam principalmente a África e algumas partes da Arábia.' },
    { id: '4', texto: 'São onívoros e se alimentam de frutas, sementes, pequenos animais e insetos.' },
  ];

  return (
    <View style={styles.wrapper}>
      <FlatList
        data={curiosidades}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Text style={styles.paragraph}>• {item.texto}</Text>
        )}
        ListHeaderComponent={
          <>

            <Image
              source={require('./assets/babuino.jpg')}
              style={styles.image}
            />
            <Text style={styles.paragraph}>
              Os babuínos são primatas do gênero Papio, conhecidos por sua inteligência e comportamento social complexo.
              Vivem em grupos que podem chegar a centenas de indivíduos e possuem uma hierarquia bem definida.
            </Text>
            <Text style={styles.paragraph}>
              São encontrados em diversas regiões da África e possuem uma dieta onívora, comendo desde frutas até pequenos animais.
              Além disso, são capazes de adaptar seu comportamento ao ambiente, demonstrando grande capacidade de aprendizado.
            </Text>
            <Text style={[styles.title, { color: 'green' }]}>Curiosidades</Text>
          </>
        }
        contentContainerStyle={styles.container}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#fff',
  },
  container: {
    padding: 20,
    paddingBottom: 40,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    fontWeight: 'bold',
    alignSelf: 'center',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
    color: '#333',
  },
  image: {
    borderRadius: 10,
    marginBottom: 20,
    alignSelf: 'center', 
    width: 600,
    height: 400,
  },
});
