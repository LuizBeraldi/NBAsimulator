import React, { useState } from 'react';
import { createMaterialBottomTabNavigator } from '@react-navigation/material-bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { NavigationContainer } from '@react-navigation/native';
import { View, Text, ScrollView, TouchableOpacity, Image, StyleSheet, TextInput } from 'react-native';
import TelaClassificacao from './src/TelaClassificacao';
import TelaConfrontos from './src/TelaConfrontos';
import TelaPlayoffs from './src/TelaPlayoffs';

// Criação dos navegadores de abas e pilha
const Tab = createMaterialBottomTabNavigator();
const Stack = createStackNavigator();

// Lista de times da NBA
const times = [
  'ATL', 'BKN', 'BOS', 'CHA', 'CHI',
  'CLE', 'DAL', 'DEN', 'DET', 'GSW',
  'HOU', 'IND', 'LAC', 'LAL', 'MEM',
  'MIA', 'MIL', 'MIN', 'NOP', 'NYK',
  'OKC', 'ORL', 'PHI', 'PHX', 'POR',
  'SAC', 'SAS', 'TOR', 'UTA', 'WAS'
];

// Mapeamento de siglas para nomes completos dos times
const NomesTimes = {
  ATL: 'Atlanta Hawks', BKN: 'Brooklyn Nets', BOS: 'Boston Celtics', CHA: 'Charlotte Hornets', CHI: 'Chicago Bulls',
  CLE: 'Cleveland Cavaliers', DAL: 'Dallas Mavericks', DEN: 'Denver Nuggets', DET: 'Detroit Pistons', GSW: 'Golden State Warriors',
  HOU: 'Houston Rockets', IND: 'Indiana Pacers', LAC: 'Los Angeles Clippers', LAL: 'Los Angeles Lakers', MEM: 'Memphis Grizzlies',
  MIA: 'Miami Heat', MIL: 'Milwaukee Bucks', MIN: 'Minnesota Timberwolves', NOP: 'New Orleans Pelicans', NYK: 'New York Knicks',
  OKC: 'Oklahoma City Thunder', ORL: 'Orlando Magic', PHI: 'Philadelphia 76ers', PHX: 'Phoenix Suns', POR: 'Portland Trail Blazers',
  SAC: 'Sacramento Kings', SAS: 'San Antonio Spurs', TOR: 'Toronto Raptors', UTA: 'Utah Jazz', WAS: 'Washington Wizards'
};

// Componente principal da aplicação
const App = () => {
  // Estados para gerenciar os jogos, classificação e status dos playoffs
  const [jogos, setJogos] = useState([]);
  const [classificacao, setClassificacao] = useState(times.map(time => ({ nome: time, vitorias: 0, derrotas: 0 })));
  const [playoffsGerados, setPlayoffsGerados] = useState(false);

  // Função para adicionar ou atualizar um jogo
  const adicionarJogo = (jogo) => {
    const jogosAtualizados = [...jogos];
    const indice = jogosAtualizados.findIndex(j => j.numeroJogo === jogo.numeroJogo);
    if (indice !== -1) {
      jogosAtualizados[indice] = jogo;
    } else {
      jogosAtualizados.push(jogo);
    }
    setJogos(jogosAtualizados);
  };

  // Função para enviar resultados e calcular a classificação
  const enviarResultados = () => {
    calcularClassificacao();
  };

  // Função para calcular a classificação com base nos jogos
  const calcularClassificacao = () => {
    const classificacaoAtualizada = times.map(time => ({ nome: time, vitorias: 0, derrotas: 0 }));

    jogos.forEach(jogo => {
      const { timeCasa, timeFora, placarCasa, placarFora } = jogo;
      const indiceCasa = classificacaoAtualizada.findIndex(time => time.nome === timeCasa);
      const indiceFora = classificacaoAtualizada.findIndex(time => time.nome === timeFora);

      if (placarCasa > placarFora) {
        classificacaoAtualizada[indiceCasa].vitorias += 1;
        classificacaoAtualizada[indiceFora].derrotas += 1;
      } else if (placarCasa < placarFora) {
        classificacaoAtualizada[indiceCasa].derrotas += 1;
        classificacaoAtualizada[indiceFora].vitorias += 1;
      }
    });

    classificacaoAtualizada.sort((a, b) => b.vitorias - a.vitorias);
    setClassificacao(classificacaoAtualizada);
  };

  // Função para randomizar os resultados dos jogos
  const randomizarResultados = () => {
    let jogosRandomizados = [];
    let resultadosTimes = times.map(time => ({ nome: time, vitorias: 0, derrotas: 0, totalJogos: 0 }));

    const maxTentativas = 10000;
    let tentativas = 0;

    while (resultadosTimes.some(time => time.totalJogos < 82) && tentativas < maxTentativas) {
      let timeCasa = times[Math.floor(Math.random() * times.length)];
      let timeFora;

      do {
        timeFora = times[Math.floor(Math.random() * times.length)];
      } while (timeFora === timeCasa);

      let indiceCasa = resultadosTimes.findIndex(time => time.nome === timeCasa);
      let indiceFora = resultadosTimes.findIndex(time => time.nome === timeFora);

      if (resultadosTimes[indiceCasa].totalJogos < 82 && resultadosTimes[indiceFora].totalJogos < 82) {
        let placarCasa, placarFora;
        do {
          placarCasa = Math.floor(Math.random() * 150);
          placarFora = Math.floor(Math.random() * 150);
        } while (placarCasa === placarFora);

        if (placarCasa > placarFora) {
          resultadosTimes[indiceCasa].vitorias++;
          resultadosTimes[indiceFora].derrotas++;
        } else {
          resultadosTimes[indiceCasa].derrotas++;
          resultadosTimes[indiceFora].vitorias++;
        }

        resultadosTimes[indiceCasa].totalJogos++;
        resultadosTimes[indiceFora].totalJogos++;

        jogosRandomizados.push({
          numeroJogo: jogosRandomizados.length,
          timeCasa,
          timeFora,
          placarCasa,
          placarFora,
        });
      }

      tentativas++;
    }

    setJogos(jogosRandomizados);
    setClassificacao(resultadosTimes.map(({ nome, vitorias, derrotas }) => ({ nome, vitorias, derrotas })));
  };

  // Função para zerar a classificação
  const zerarClassificacao = () => {
    const classificacaoZerada = times.map(time => ({ nome: time, vitorias: 0, derrotas: 0 }));
    setClassificacao(classificacaoZerada);
  };

  // Componente para exibir a lista de times
  const TelaTimes = ({ navigation }) => {
    const [busca, setBusca] = useState(''); // Estado para armazenar o texto de busca

    const imagensTimes = {
      ATL: require('./images/ATL.png'), BKN: require('./images/BKN.png'), BOS: require('./images/BOS.png'),
      CHA: require('./images/CHA.png'), CHI: require('./images/CHI.png'), CLE: require('./images/CLE.png'),
      DAL: require('./images/DAL.png'), DEN: require('./images/DEN.png'), DET: require('./images/DET.png'),
      GSW: require('./images/GSW.png'), HOU: require('./images/HOU.png'), IND: require('./images/IND.png'),
      LAC: require('./images/LAC.png'), LAL: require('./images/LAL.png'), MEM: require('./images/MEM.png'),
      MIA: require('./images/MIA.png'), MIL: require('./images/MIL.png'), MIN: require('./images/MIN.png'),
      NOP: require('./images/NOP.png'), NYK: require('./images/NYK.png'), OKC: require('./images/OKC.png'),
      ORL: require('./images/ORL.png'), PHI: require('./images/PHI.png'), PHX: require('./images/PHX.png'),
      POR: require('./images/POR.png'), SAC: require('./images/SAC.png'), SAS: require('./images/SAS.png'),
      TOR: require('./images/TOR.png'), UTA: require('./images/UTA.png'), WAS: require('./images/WAS.png'),
    };

    // Filtrar os times com base no texto de busca
    const timesFiltrados = times.filter(time => {
      const nomeCompleto = NomesTimes[time].toLowerCase();
      return nomeCompleto.includes(busca.toLowerCase());
    });

    const linhas = [];
    for (let i = 0; i < timesFiltrados.length; i += 5) {
      linhas.push(timesFiltrados.slice(i, i + 5));
    }

    return (
      <View style={{ flex: 1 }}>
        <TextInput
          style={styles.input}
          placeholder="Buscar time..."
          value={busca}
          onChangeText={setBusca}
        />
        <ScrollView contentContainerStyle={{ padding: 10 }}>
          {linhas.map((linha, indiceLinha) => (
            <View key={indiceLinha} style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 }}>
              {linha.map(time => (
                <TouchableOpacity
                  key={time}
                  style={{ flex: 1, margin: 5, alignItems: 'center', justifyContent: 'center', height: 70, borderWidth: 1, borderColor: '#ccc', borderRadius: 5 }}
                  onPress={() => navigation.navigate('TelaConfrontos', { time })}
                >
                  <Image source={imagensTimes[time]} style={{ width: 40, height: 40 }} />
                  <Text>{time}</Text>
                </TouchableOpacity>
              ))}
            </View>
          ))}
        </ScrollView>
      </View>
    );
  };

  // Navegação em pilha para a tela de times e confrontos
  const PilhaTimes = () => (
    <Stack.Navigator>
      <Stack.Screen name="Times" component={TelaTimes} />
      <Stack.Screen name="TelaConfrontos" component={TelaConfrontos} />
    </Stack.Navigator>
  );

  return (
    <NavigationContainer>
      <Tab.Navigator>
        <Tab.Screen name="Times" component={PilhaTimes} />
        <Tab.Screen name="Classificação">
          {({ navigation }) => (
            <TelaClassificacao
              classificacao={classificacao}
              zerarClassificacao={zerarClassificacao}
              randomizarResultados={randomizarResultados}
              jogos={jogos}
              adicionarJogo={adicionarJogo}
              enviarResultados={enviarResultados}
              setPlayoffsGerados={setPlayoffsGerados}
              navigation={navigation}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Playoffs">
          {() => (
            <TelaPlayoffs
              classificacao={classificacao}
              playoffsGerados={playoffsGerados}
            />
          )}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    margin: 10,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
});

export default App;