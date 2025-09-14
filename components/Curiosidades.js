import React, { useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  Platform,
  StatusBar,
  TextInput,
  Image,
  FlatList,
  Keyboard,
} from 'react-native';
import { Appbar, Text, useTheme } from 'react-native-paper';

const curiosidadesIniciais = [
  { id: '1', text: 'Saguis são primatas pequenos e ágeis.' },
  { id: '2', text: 'Saguis vivem principalmente em florestas tropicais do Brasil.' },
  { id: '3', text: 'Sagui são conhecidos por seus hábitos sociais e vocalizações variadas.' },
  { id: '4', text: 'Babuínos são primatas muito sociais que vivem em grandes grupos.' },
  { id: '5', text: 'Babuinos habitam a África e algumas partes da Arábia.' },
  { id: '6', text: 'Macacos e humanos compartilham cerca de 93% a 98% do DNA, dependendo da espécie.' },
  { id: '7', text: 'Algumas espécies, como os macacos-prego, usam pedras para quebrar nozes ou conchas — um comportamento considerado sinal de inteligência.' },
  { id: '8', text: 'A maioria dos macacos dorme em árvores, em galhos altos, para se proteger de predadores.' },
  { id: '9', text: 'Macacos se comunicam com sons, expressões faciais e gestos, e algumas espécies têm chamados específicos para diferentes perigos (como "cobra!" ou "águia!").' },
];

export default function HelpScreen({ navigation }) {
  const theme = useTheme();
  const [curiosidades, setCuriosidades] = useState(curiosidadesIniciais);
  const [inputCuriosidade, setInputCuriosidade] = useState('');

  function adicionarCuriosidade() {
    if (inputCuriosidade.trim().length > 0) {
      setCuriosidades([
        ...curiosidades,
        { id: (curiosidades.length + 1).toString(), text: inputCuriosidade.trim() },
      ]);
      setInputCuriosidade('');
    }
  }

  return (
    <View style={styles.wrapper}>
      <Appbar.Header style={{ backgroundColor: '#3cb13cff' }}>
        <Appbar.Content title="Curiosidades" titleStyle={{ color: '#fff' }} />
      </Appbar.Header>
      <ScrollView contentContainerStyle={styles.container}>
        <FlatList
          data={curiosidades}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <Text style={styles.paragraph}>• {item.text}</Text>
          )}
          ListEmptyComponent={<Text>Nenhuma curiosidade adicionada.</Text>}
        />

        <TextInput
          placeholder="Adicione uma curiosidade..."
          value={inputCuriosidade}
          onChangeText={setInputCuriosidade}
          onSubmitEditing={adicionarCuriosidade}
          style={styles.input}
          returnKeyType="done"
        />
      </ScrollView>
    </View>
  );
}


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

  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
    color: '#333',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    marginBottom: 20,
  },
});