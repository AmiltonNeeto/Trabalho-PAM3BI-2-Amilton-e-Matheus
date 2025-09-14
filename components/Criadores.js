import React from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
  Image,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Text } from 'react-native-paper';

const dados = [
  {
    id: '1',
    titulo: 'Criadores de Babuínos',
    imagem: require('./assets/zoologico.jpg'),
    descricao:
      'San Diego Zoo Safari Park (EUA): Um dos maiores e mais reconhecidos parques de vida selvagem do mundo, com programas de conservação e criação de babuínos em cativeiro.',
    curiosidades: [
      'Localizado na Califórnia, EUA.',
      'Focado em conservação e educação ambiental.',
      'Programas de reprodução para espécies ameaçadas.',
      'Abriga diversos animais selvagens além dos babuínos.',
    ],
  },
  {
    id: '2',
    titulo: 'Criadores de Saguis',
    imagem: require('./assets/butantan.jpg'),
    descricao:
      'Instituto Butantan (Brasil): Além de pesquisas com serpentes, atua na conservação e estudo de saguis com programas de manejo e reprodução para pesquisa e educação ambiental.',
    curiosidades: [
      'Famoso centro de pesquisa em São Paulo, Brasil.',
      'Contribui para conservação de espécies brasileiras.',
      'Realiza manejo e educação ambiental.',
      'Possui programas de reprodução em cativeiro.',
    ],
  },
];

export default function Criadores() {
  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.row}>
          {dados.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={[styles.title, { color: '#3cb13cff' }]}>{item.titulo}</Text>
              <Image source={item.imagem} style={styles.image} />
              <Text style={styles.paragraph}>{item.descricao}</Text>
              <Text style={[styles.title, { color: '#3cb13cff' }, { fontSize: 18, marginTop: 15 }]}>
                Curiosidades
              </Text>
              {item.curiosidades.map((curio, index) => (
                <Text key={index} style={styles.paragraph}>• {curio}</Text>
              ))}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const windowWidth = Dimensions.get('window').width;
const cardWidth = windowWidth > 600 ? (windowWidth - 60) / 2 : windowWidth - 40;

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
    backgroundColor: '#fff',
  },
  container: {
    paddingBottom: 20, // dá espaço no final do scroll
  },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',   // permite os elementos quebrarem de linha
    justifyContent: 'center',
    padding: 20,
    gap: 10,
  },  
  card: {
    width: cardWidth,
    backgroundColor: '#fff',
    marginBottom: 30,
  },
  title: {
    fontSize: 22,
    marginBottom: 10,
    fontWeight: 'bold',
    alignSelf: 'center',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 8,
    color: '#333',
  },
  image: {
    width: '100%',
    height: 140,
    borderRadius: 10,
    marginBottom: 15,
  },
});
