import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Image, TouchableOpacity, Modal } from 'react-native';
import * as Location from 'expo-location';

const TelaConfrontos = ({ route, navigation }) => {
  const { time } = route.params;
  const [mostrarInformacoes, setMostrarInformacoes] = useState(false);
  const [localizacaoUsuario, setLocalizacaoUsuario] = useState(null);

  // Mapeamento de imagens dos times
  const imagensTimes = {
    ATL: require('../images/ATL.png'), BKN: require('../images/BKN.png'), BOS: require('../images/BOS.png'),
    CHA: require('../images/CHA.png'), CHI: require('../images/CHI.png'), CLE: require('../images/CLE.png'),
    DAL: require('../images/DAL.png'), DEN: require('../images/DEN.png'), DET: require('../images/DET.png'),
    GSW: require('../images/GSW.png'), HOU: require('../images/HOU.png'), IND: require('../images/IND.png'),
    LAC: require('../images/LAC.png'), LAL: require('../images/LAL.png'), MEM: require('../images/MEM.png'),
    MIA: require('../images/MIA.png'), MIL: require('../images/MIL.png'), MIN: require('../images/MIN.png'),
    NOP: require('../images/NOP.png'), NYK: require('../images/NYK.png'), OKC: require('../images/OKC.png'),
    ORL: require('../images/ORL.png'), PHI: require('../images/PHI.png'), PHX: require('../images/PHX.png'),
    POR: require('../images/POR.png'), SAC: require('../images/SAC.png'), SAS: require('../images/SAS.png'),
    TOR: require('../images/TOR.png'), UTA: require('../images/UTA.png'), WAS: require('../images/WAS.png'),
  };

  // Mapeamento de siglas para nomes completos dos times
  const nomesCompletosTimes = {
    ATL: 'Atlanta Hawks', BKN: 'Brooklyn Nets', BOS: 'Boston Celtics',
    CHA: 'Charlotte Hornets', CHI: 'Chicago Bulls', CLE: 'Cleveland Cavaliers',
    DAL: 'Dallas Mavericks', DEN: 'Denver Nuggets', DET: 'Detroit Pistons',
    GSW: 'Golden State Warriors', HOU: 'Houston Rockets', IND: 'Indiana Pacers',
    LAC: 'LA Clippers', LAL: 'Los Angeles Lakers', MEM: 'Memphis Grizzlies',
    MIA: 'Miami Heat', MIL: 'Milwaukee Bucks', MIN: 'Minnesota Timberwolves',
    NOP: 'New Orleans Pelicans', NYK: 'New York Knicks', OKC: 'Oklahoma City Thunder',
    ORL: 'Orlando Magic', PHI: 'Philadelphia 76ers', PHX: 'Phoenix Suns',
    POR: 'Portland Trail Blazers', SAC: 'Sacramento Kings', SAS: 'San Antonio Spurs',
    TOR: 'Toronto Raptors', UTA: 'Utah Jazz', WAS: 'Washington Wizards',
  };

  // Informações detalhadas sobre os times (incluindo títulos)
  const informacoesTimes = {
    ATL: { cidade: 'Atlanta', estado: 'Geórgia', estadio: 'State Farm Arena', coordenadas: { latitude: 33.7574, longitude: -84.3963 }, titulos: 1 },
    BKN: { cidade: 'Brooklyn', estado: 'Nova York', estadio: 'Barclays Center', coordenadas: { latitude: 40.6826, longitude: -73.9754 }, titulos: 0 },
    BOS: { cidade: 'Boston', estado: 'Massachusetts', estadio: 'TD Garden', coordenadas: { latitude: 42.3662, longitude: -71.0621 }, titulos: 18 },
    CHA: { cidade: 'Charlotte', estado: 'Carolina do Norte', estadio: 'Spectrum Center', coordenadas: { latitude: 35.2251, longitude: -80.8392 }, titulos: 0 },
    CHI: { cidade: 'Chicago', estado: 'Illinois', estadio: 'United Center', coordenadas: { latitude: 41.8807, longitude: -87.6742 }, titulos: 6 },
    CLE: { cidade: 'Cleveland', estado: 'Ohio', estadio: 'Rocket Mortgage FieldHouse', coordenadas: { latitude: 41.4965, longitude: -81.6882 }, titulos: 1 },
    DAL: { cidade: 'Dallas', estado: 'Texas', estadio: 'American Airlines Center', coordenadas: { latitude: 32.7905, longitude: -96.8103 }, titulos: 1 },
    DEN: { cidade: 'Denver', estado: 'Colorado', estadio: 'Ball Arena', coordenadas: { latitude: 39.7487, longitude: -105.0077 }, titulos: 1 },
    DET: { cidade: 'Detroit', estado: 'Michigan', estadio: 'Little Caesars Arena', coordenadas: { latitude: 42.3411, longitude: -83.0553 }, titulos: 3 },
    GSW: { cidade: 'San Francisco', estado: 'Califórnia', estadio: 'Chase Center', coordenadas: { latitude: 37.7680, longitude: -122.3875 }, titulos: 7 },
    HOU: { cidade: 'Houston', estado: 'Texas', estadio: 'Toyota Center', coordenadas: { latitude: 29.7508, longitude: -95.3621 }, titulos: 2 },
    IND: { cidade: 'Indianapolis', estado: 'Indiana', estadio: 'Gainbridge Fieldhouse', coordenadas: { latitude: 39.7639, longitude: -86.1555 }, titulos: 0 },
    LAC: { cidade: 'Los Angeles', estado: 'Califórnia', estadio: 'Crypto.com Arena', coordenadas: { latitude: 34.0430, longitude: -118.2673 }, titulos: 0 },
    LAL: { cidade: 'Los Angeles', estado: 'Califórnia', estadio: 'Crypto.com Arena', coordenadas: { latitude: 34.0430, longitude: -118.2673 }, titulos: 17 },
    MEM: { cidade: 'Memphis', estado: 'Tennessee', estadio: 'FedExForum', coordenadas: { latitude: 35.1381, longitude: -90.0506 }, titulos: 0 },
    MIA: { cidade: 'Miami', estado: 'Flórida', estadio: 'FTX Arena', coordenadas: { latitude: 25.7814, longitude: -80.1870 }, titulos: 3 },
    MIL: { cidade: 'Milwaukee', estado: 'Wisconsin', estadio: 'Fiserv Forum', coordenadas: { latitude: 43.0451, longitude: -87.9174 }, titulos: 2 },
    MIN: { cidade: 'Minneapolis', estado: 'Minnesota', estadio: 'Target Center', coordenadas: { latitude: 44.9795, longitude: -93.2762 }, titulos: 0 },
    NOP: { cidade: 'New Orleans', estado: 'Louisiana', estadio: 'Smoothie King Center', coordenadas: { latitude: 29.9490, longitude: -90.0821 }, titulos: 0 },
    NYK: { cidade: 'New York', estado: 'Nova York', estadio: 'Madison Square Garden', coordenadas: { latitude: 40.7505, longitude: -73.9934 }, titulos: 2 },
    OKC: { cidade: 'Oklahoma City', estado: 'Oklahoma', estadio: 'Paycom Center', coordenadas: { latitude: 35.4634, longitude: -97.5151 }, titulos: 1 },
    ORL: { cidade: 'Orlando', estado: 'Flórida', estadio: 'Amway Center', coordenadas: { latitude: 28.5392, longitude: -81.3839 }, titulos: 0 },
    PHI: { cidade: 'Philadelphia', estado: 'Pensilvânia', estadio: 'Wells Fargo Center', coordenadas: { latitude: 39.9012, longitude: -75.1720 }, titulos: 3 },
    PHX: { cidade: 'Phoenix', estado: 'Arizona', estadio: 'Footprint Center', coordenadas: { latitude: 33.4457, longitude: -112.0712 }, titulos: 0 },
    POR: { cidade: 'Portland', estado: 'Oregon', estadio: 'Moda Center', coordenadas: { latitude: 45.5316, longitude: -122.6668 }, titulos: 1 },
    SAC: { cidade: 'Sacramento', estado: 'Califórnia', estadio: 'Golden 1 Center', coordenadas: { latitude: 38.5802, longitude: -121.4996 }, titulos: 1 },
    SAS: { cidade: 'San Antonio', estado: 'Texas', estadio: 'AT&T Center', coordenadas: { latitude: 29.4270, longitude: -98.4375 }, titulos: 5 },
    TOR: { cidade: 'Toronto', estado: 'Ontário', estadio: 'Scotiabank Arena', coordenadas: { latitude: 43.6435, longitude: -79.3791 }, titulos: 1 },
    UTA: { cidade: 'Salt Lake City', estado: 'Utah', estadio: 'Vivint Arena', coordenadas: { latitude: 40.7683, longitude: -111.9011 }, titulos: 0 },
    WAS: { cidade: 'Washington', estado: 'Distrito de Colúmbia', estadio: 'Capital One Arena', coordenadas: { latitude: 38.8981, longitude: -77.0209 }, titulos: 1 },
  };

  // Lista de times da Conferência Oeste e Leste
  const timesOeste = ['DAL', 'DEN', 'GSW', 'HOU', 'LAC', 'LAL', 'MEM', 'MIN', 'NOP', 'OKC', 'PHX', 'POR', 'SAC', 'SAS', 'UTA'];
  const timesLeste = ['ATL', 'BKN', 'BOS', 'CHA', 'CHI', 'CLE', 'DET', 'IND', 'MIA', 'MIL', 'NYK', 'ORL', 'PHI', 'TOR', 'WAS'];

  // Filtra os times da conferência, excluindo o time selecionado
  const timesOesteFiltrados = timesOeste.filter(t => t !== time).sort();
  const timesLesteFiltrados = timesLeste.filter(t => t !== time).sort();

  // Função para renderizar os confrontos
  const renderizarConfrontos = (times, conferencia) => {
    return (
      <View key={conferencia}>
        <Text style={{ fontSize: 20, textAlign: 'center', marginVertical: 10 }}>Conferência {conferencia}</Text>
        {times.map((oponente, indice) => {
          return (
            <View key={indice} style={estilos.containerConfronto}>
              <View style={estilos.containerTime}>
                <Image source={imagensTimes[time]} style={estilos.imagemTime} />
                <Text style={estilos.nomeTime}>{time}</Text>
              </View>
              <Text style={estilos.vs}>vs</Text>
              <View style={estilos.containerTime}>
                <Text style={estilos.nomeTime}>{oponente}</Text>
                <Image source={imagensTimes[oponente]} style={estilos.imagemTime} />
              </View>
            </View>
          );
        })}
      </View>
    );
  };

  // Efeito para obter a localização do usuário
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErroLocalizacao('Permissão para acessar a localização foi negada.');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocalizacaoUsuario(location.coords);
    })();
  }, []);

  // Função para calcular a distância entre duas coordenadas geográficas
  const calcularDistancia = (lat1, lon1, lat2, lon2) => {
    const raioTerra = 6371; // Raio da Terra em quilômetros
    const dLat = (lat2 - lat1) * (Math.PI / 180);
    const dLon = (lon2 - lon1) * (Math.PI / 180);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * (Math.PI / 180)) * Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const distancia = raioTerra * c;
    return distancia.toFixed(2); // Distância em quilômetros com 2 casas decimais
  };

  // Informações do time selecionado
  const infoTime = informacoesTimes[time] || { cidade: 'Desconhecida', estado: 'Desconhecido', estadio: 'Desconhecido', coordenadas: { latitude: 0, longitude: 0 } };

  // Calcula a distância entre o usuário e o estádio do time
  let distancia = null;
  if (localizacaoUsuario && infoTime.coordenadas) {
    distancia = calcularDistancia(
      localizacaoUsuario.latitude,
      localizacaoUsuario.longitude,
      infoTime.coordenadas.latitude,
      infoTime.coordenadas.longitude
    );
  }

  return (
    <ScrollView>
      {/*Cabeçalho Confrontos e o botão Mais Informações*/}
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Confrontos</Text>
        <TouchableOpacity
          style={estilos.botaoMaisInformacoes}
          onPress={() => setMostrarInformacoes(true)}>
          <Text style={estilos.textoBotao}>Mais Informações</Text>
        </TouchableOpacity>
      </View>

      <Text style={{ fontSize: 18, textAlign: 'center', marginBottom: 20 }}>{nomesCompletosTimes[time]}</Text>
      {renderizarConfrontos(timesOesteFiltrados, 'Oeste')}
      {renderizarConfrontos(timesLesteFiltrados, 'Leste')}

      {/*Modal para exibir mais informações*/}
      <Modal
        visible={mostrarInformacoes}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setMostrarInformacoes(false)}>
        <View style={estilos.modalContainer}>
          <View style={estilos.modalContent}>
            <Text style={estilos.modalTitulo}>Mais Informações sobre {time}</Text>
            <Text style={estilos.modalTexto}>Estado: {infoTime.estado}</Text>
            <Text style={estilos.modalTexto}>Cidade: {infoTime.cidade}</Text>
            <Text style={estilos.modalTexto}>Estádio: {infoTime.estadio}</Text>
            <Text style={estilos.modalTexto}>Títulos: {infoTime.titulos}</Text>
            {distancia && (
              <Text style={estilos.modalTexto}>
                Distância: {distancia} km
              </Text>
            )}
            <TouchableOpacity
              style={estilos.botaoFechar}
              onPress={() => setMostrarInformacoes(false)}
            >
              <Text style={estilos.textoBotaoFechar}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

// Estilos da tela de confrontos
const estilos = StyleSheet.create({
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 10,
    marginTop: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  botaoMaisInformacoes: {
    backgroundColor: '#007bff',
    padding: 10,
    borderRadius: 5,
  },
  textoBotao: {
    color: '#fff',
    fontSize: 16,
  },
  containerConfronto: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  containerTime: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imagemTime: {
    width: 40,
    height: 40,
    marginRight: 10,
  },
  nomeTime: {
    fontSize: 16,
  },
  vs: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalTexto: {
    fontSize: 16,
    marginBottom: 10,
  },
  botaoFechar: {
    marginTop: 10,
    backgroundColor: '#dc3545',
    padding: 10,
    borderRadius: 5,
  },
  textoBotaoFechar: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default TelaConfrontos;