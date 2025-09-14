import React, { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Platform,
  StatusBar,
  Image,
  FlatList,
  TextInput,
  Switch,
  TouchableOpacity,
  Text,
  ScrollView,
  Alert,
  Dimensions,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Sagui() {
  const [nome, setNome] = useState('');
  const [local, setLocal] = useState('');
  const [quantidade, setQuantidade] = useState('');
  const [comportamento, setComportamento] = useState('');
  const [grupo, setGrupo] = useState(false);
  const [observacoes, setObservacoes] = useState('');
  const [listaObservacoes, setListaObservacoes] = useState([]);

  useEffect(() => {
    carregarObservacoes();
  }, []);

  const carregarObservacoes = async () => {
    try {
      const dados = await AsyncStorage.getItem('observacoesSagui');
      if (dados !== null) setListaObservacoes(JSON.parse(dados));
      else setListaObservacoes([]);
    } catch {
      Alert.alert('Erro', 'Não foi possível carregar as observações.');
    }
  };

  const salvarObservacao = async () => {
    if (!nome || !local || !quantidade || !comportamento) {
      Alert.alert('Atenção', 'Preencha todos os campos obrigatórios!');
      return;
    }

    const novaObservacao = {
      id: Date.now().toString(),
      nome,
      local,
      quantidade,
      comportamento,
      grupo,
      observacoes,
      data: new Date().toISOString(),
    };

    const novaLista = [...listaObservacoes, novaObservacao];

    try {
      await AsyncStorage.setItem('observacoesSagui', JSON.stringify(novaLista));
      setListaObservacoes(novaLista);
      Alert.alert('Sucesso', 'Observação salva!');
      setNome(''); setLocal(''); setQuantidade('');
      setComportamento(''); setGrupo(false); setObservacoes('');
    } catch {
      Alert.alert('Erro', 'Não foi possível salvar a observação.');
    }
  };

  const deletarObservacao = async (id) => {
    const novaLista = listaObservacoes.filter((item) => item.id !== id);
    try {
      await AsyncStorage.setItem('observacoesSagui', JSON.stringify(novaLista));
      setListaObservacoes(novaLista);
      Alert.alert('Sucesso', 'Observação deletada!');
    } catch {
      Alert.alert('Erro', 'Não foi possível deletar a observação.');
    }
  };

  return (
    <View style={styles.wrapper}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.imageContainer}>
          <Image source={require('./assets/sagui.jpeg')} style={styles.image} resizeMode="cover" />
        </View>

        <Text style={styles.paragraph}>
          Os saguis são pequenos primatas pertencentes à família Callitrichidae, encontrados principalmente nas florestas da América do Sul, especialmente no Brasil.
        </Text>
        <Text style={styles.paragraph}>
          Alimentam-se de frutas, insetos, néctar, pequenos animais e, em alguns casos, seiva de árvores, que extraem com seus dentes especializados.
        </Text>

        <Text style={[styles.title, { color: 'green' }]}>Curiosidades</Text>
        <FlatList
          data={[
            { id: '1', texto: 'Saguis costumam ter gêmeos em quase todas as gestações.' },
            { id: '2', texto: 'Eles usam seus dentes afiados para extrair seiva das árvores.' },
            { id: '3', texto: 'Vivem em grupos familiares e todos ajudam a cuidar dos filhotes.' },
            { id: '4', texto: 'Se comunicam através de sons agudos, assobios e chilreados.' },
          ]}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Text style={styles.paragraph}>• {item.texto}</Text>}
        />

        <Text style={[styles.title, { marginTop: 30 }]}>Ficha de Observação de Sagui</Text>

        <View style={styles.row}>
          <TextInput
            style={styles.input}
            placeholder="Nome"
            value={nome}
            onChangeText={setNome}
          />
          <TextInput
            style={styles.input}
            placeholder="Local"
            value={local}
            onChangeText={setLocal}
          />
          <TextInput
            style={styles.input}
            placeholder="Quantidade"
            keyboardType="numeric"
            value={quantidade}
            onChangeText={setQuantidade}
          />
        </View>

        <View style={[styles.row, { alignItems: 'center' }]}>
          <TextInput
            style={[styles.input, { flex: 2 }]}
            placeholder="Comportamento"
            value={comportamento}
            onChangeText={setComportamento}
          />
          <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1, marginLeft: 10 }}>
            <Text style={{ fontSize: 16, marginRight: 8 }}>Estava em grupo?</Text>
            <Switch value={grupo} onValueChange={setGrupo} />
          </View>
        </View>

        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Observações adicionais"
          value={observacoes}
          onChangeText={setObservacoes}
          multiline
        />

        <TouchableOpacity style={styles.button} onPress={salvarObservacao}>
          <Text style={styles.buttonText}>Salvar Observação</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: 'green', marginBottom: 30 }]}
          onPress={() => setListaObservacoes([])}
        >
          <Text style={styles.buttonText}>Limpar Tela</Text>
        </TouchableOpacity>

        <Text style={[styles.title, { marginTop: 30 }]}>Observações Salvas</Text>

        {listaObservacoes.length === 0 ? (
          <Text>Nenhuma observação salva.</Text>
        ) : (
          <FlatList
            data={listaObservacoes}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.itemTitle}>Nome: {item.nome}</Text>
                <Text>Local: {item.local}</Text>
                <Text>Quantidade: {item.quantidade}</Text>
                <Text>Comportamento: {item.comportamento}</Text>
                <Text>Estava em grupo? {item.grupo ? 'Sim' : 'Não'}</Text>
                {item.observacoes ? <Text>Observações: {item.observacoes}</Text> : null}
                <Text style={styles.data}>Data: {new Date(item.data).toLocaleString()}</Text>

                <TouchableOpacity
                  onPress={() => deletarObservacao(item.id)}
                  style={[styles.button, { backgroundColor: 'red', marginTop: 10 }]}
                >
                  <Text style={styles.buttonText}>Deletar</Text>
                </TouchableOpacity>
              </View>
            )}
            style={{ marginTop: 10 }}
          />
        )}
      </ScrollView>
    </View>
  );
}

const { width } = Dimensions.get('window');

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
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 15,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: 'green',
    alignSelf: 'center',
    textAlign: 'center',
  },
  paragraph: {
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
    color: '#333',
    textAlign: 'justify',
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 3 / 2,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 20,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    marginBottom: 15,
    flexGrow: 1,
    minWidth: '45%',
  },
  button: {
    backgroundColor: 'green',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 15,
    alignSelf: 'center',
    minWidth: 160,
    width: width * 0.6,
    maxWidth: 300,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  item: {
    backgroundColor: '#e0f2e9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  itemTitle: {
    fontWeight: 'bold',
    marginBottom: 5,
  },
  data: {
    marginTop: 8,
    fontSize: 12,
    color: '#555',
  },
});
