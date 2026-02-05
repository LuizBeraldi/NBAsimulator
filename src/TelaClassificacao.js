import React from 'react';
import { View, Text, StyleSheet, ScrollView, Button } from 'react-native';

// Lista de times da Conferência Oeste e Leste
const TimesConferenciaOeste = ['DAL', 'DEN', 'GSW', 'HOU', 'LAC', 'LAL', 'MEM', 'MIN', 'NOP', 'OKC', 'PHX', 'POR', 'SAC', 'SAS', 'UTA'];
const TimesConferenciaLeste = ['ATL', 'BKN', 'BOS', 'CHA', 'CHI', 'CLE', 'DET', 'IND', 'MIA', 'MIL', 'NYK', 'ORL', 'PHI', 'TOR', 'WAS'];

// Mapeamento de siglas para nomes completos dos times
const NomesTimes = {
  ATL: 'Atlanta Hawks', BKN: 'Brooklyn Nets', BOS: 'Boston Celtics', CHA: 'Charlotte Hornets', CHI: 'Chicago Bulls',
  CLE: 'Cleveland Cavaliers', DAL: 'Dallas Mavericks', DEN: 'Denver Nuggets', DET: 'Detroit Pistons', GSW: 'Golden State Warriors',
  HOU: 'Houston Rockets', IND: 'Indiana Pacers', LAC: 'Los Angeles Clippers', LAL: 'Los Angeles Lakers', MEM: 'Memphis Grizzlies',
  MIA: 'Miami Heat', MIL: 'Milwaukee Bucks', MIN: 'Minnesota Timberwolves', NOP: 'New Orleans Pelicans', NYK: 'New York Knicks',
  OKC: 'Oklahoma City Thunder', ORL: 'Orlando Magic', PHI: 'Philadelphia 76ers', PHX: 'Phoenix Suns', POR: 'Portland Trail Blazers',
  SAC: 'Sacramento Kings', SAS: 'San Antonio Spurs', TOR: 'Toronto Raptors', UTA: 'Utah Jazz', WAS: 'Washington Wizards'
};

class TelaClassificacao extends React.Component {
  // Função para renderizar a tabela de classificação
  renderizarTabela(nomeConferencia, times) {
    const { classificacao } = this.props;

    if (!classificacao) {
      return <Text>Carregando...</Text>;
    }

    // Filtra e ordena os times da conferência
    const timesFiltrados = classificacao.filter(time => times.includes(time.nome)).sort((a, b) => b.vitorias - a.vitorias);

    return (
      <View style={estilos.containerTabela}>
        <Text style={estilos.titulo}>{nomeConferencia}</Text>
        <View style={estilos.tabela}>
          <View style={estilos.cabecalho}>
            <Text style={[estilos.rotulo, estilos.posicao]}>Posição</Text>
            <Text style={[estilos.rotulo, estilos.time]}>Time</Text>
            <Text style={[estilos.rotulo, estilos.pontos]}>Vitórias</Text>
            <Text style={[estilos.rotulo, estilos.derrotas]}>Derrotas</Text>
          </View>
          {timesFiltrados.map((time, indice) => (
            <View
              style={[
                estilos.linha, indice < 6 ? estilos.verde : indice >= 6 && indice < 10 ? estilos.azul : null,
              ]} key={indice}>
              <Text style={[estilos.posicao, { color: indice < 6 || indice >= 6 && indice < 10 ? 'white' : 'black' }]}>
                {indice + 1}º
              </Text>
              <Text style={[estilos.time, { color: indice < 6 || indice >= 6 && indice < 10 ? 'white' : 'black' }]}>
                {NomesTimes[time.nome]}
              </Text>
              <Text style={[estilos.pontos, { color: indice < 6 || indice >= 6 && indice < 10 ? 'white' : 'black' }]}>
                {time.vitorias}
              </Text>
              <Text style={[estilos.derrotas, { color: indice < 6 || indice >= 6 && indice < 10 ? 'white' : 'black' }]}>
                {time.derrotas}
              </Text>
            </View>
          ))}
        </View>
      </View>
    );
  }

  render() {
    const { zerarClassificacao, randomizarResultados, navigation, classificacao, setPlayoffsGerados } = this.props;

    return (
      <ScrollView contentContainerStyle={estilos.scrollViewContainer}>
        <View style={estilos.container}>
          {this.renderizarTabela('Conferência Oeste', TimesConferenciaOeste)}
          {this.renderizarTabela('Conferência Leste', TimesConferenciaLeste)}

          <View style={estilos.containerLegenda}>
            <View style={[estilos.legenda, estilos.legendaVerde]} />
            <Text style={estilos.textoLegenda}>Playoffs (Posições 1 a 6)</Text>

            <View style={{ width: 20 }} />

            <View style={[estilos.legenda, estilos.legendaAzul]} />
            <Text style={estilos.textoLegenda}>Play-In (Posições 7 a 10)</Text>
          </View>

          <View style={estilos.botoesContainer}>
            <Button title="Zerar Classificação" onPress={zerarClassificacao} />
            <Button title="Randomizar Resultados" onPress={randomizarResultados} />
            <Button
              title="Playoffs"
              onPress={() => {
                setPlayoffsGerados(true);
                setTimeout(() => {
                  navigation.jumpTo('Playoffs', {classificacao, playoffsGerados: true,});
                }, 100);
              }}
            />
          </View>
        </View>
      </ScrollView>
    );
  }
}

// Estilos da tela de classificação
const estilos = StyleSheet.create({
  scrollViewContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  container: {
    flex: 1,
    width: '100%',
    padding: 10,
  },
  containerTabela: {
    width: '100%',
    marginBottom: 20,
  },
  titulo: {
    fontSize: 20,
    marginBottom: 10,
    marginTop: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tabela: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    backgroundColor: '#f0f0f0',
  },
  rotulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  posicao: {
    flex: 1,
    textAlign: 'center',
  },
  time: {
    flex: 3,
    textAlign: 'center',
  },
  pontos: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  derrotas: {
    flex: 1,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  linha: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  azul: {
    backgroundColor: '#add8e6',
  },
  verde: {
    backgroundColor: '#00b35f',
  },
  containerLegenda: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  legenda: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 5,
  },
  legendaVerde: {
    backgroundColor: '#00b35f',
  },
  legendaAzul: {
    backgroundColor: '#add8e6',
  },
  textoLegenda: {
    fontSize: 14,
    marginRight: 10,
  },
  botoesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
    paddingHorizontal: 20,
    flexWrap: 'wrap',
  },
});

export default TelaClassificacao;