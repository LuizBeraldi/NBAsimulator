import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Button } from 'react-native';

// Lista de times da Conferência Oeste e Leste
const TimesConferenciaOeste = ['DAL', 'DEN', 'GSW', 'HOU', 'LAC', 'LAL', 'MEM', 'MIN', 'NOP', 'OKC', 'PHX', 'POR', 'SAC', 'SAS', 'UTA'];
const TimesConferenciaLeste = ['ATL', 'BKN', 'BOS', 'CHA', 'CHI', 'CLE', 'DET', 'IND', 'MIA', 'MIL', 'NYK', 'ORL', 'PHI', 'TOR', 'WAS'];

const TelaPlayoffs = ({ route, navigation, classificacao, playoffsGerados }) => {
  const params = route?.params || {};
  const timesClassificados = params.classificacao || classificacao;
  const playoffsGeradosStatus = params.playoffsGerados !== undefined ? params.playoffsGerados : playoffsGerados;

  // Estados para gerenciar os confrontos e resultados dos playoffs
  const [confrontosOeste, setConfrontosOeste] = useState([]);
  const [confrontosLeste, setConfrontosLeste] = useState([]);
  const [semifinalistasOeste, setSemifinalistasOeste] = useState([]);
  const [semifinalistasLeste, setSemifinalistasLeste] = useState([]);
  const [finalistasOeste, setFinalistasOeste] = useState([]);
  const [finalistasLeste, setFinalistasLeste] = useState([]);
  const [campeaoOeste, setCampeaoOeste] = useState(null);
  const [campeaoLeste, setCampeaoLeste] = useState(null);
  const [vencedorNBA, setVencedorNBA] = useState(null);
  const [playInOeste, setPlayInOeste] = useState({});
  const [playInLeste, setPlayInLeste] = useState({});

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

    // Efeito para simular os playoffs quando a tela é carregada
    useEffect(() => {
      if (playoffsGeradosStatus) {
        simularPlayoffsCompleto();
      }
    }, [playoffsGeradosStatus, timesClassificados]);

      // Função para simular os playoffs completos
  const simularPlayoffsCompleto = () => {
    if (playoffsGeradosStatus) {
      const timesOeste = timesClassificados.filter(time => TimesConferenciaOeste.includes(time.nome)).sort((a, b) => b.vitorias - a.vitorias);
      const timesLeste = timesClassificados.filter(time => TimesConferenciaLeste.includes(time.nome)).sort((a, b) => b.vitorias - a.vitorias);

      const playInOesteResultados = simularPlayIn(timesOeste);
      const playInLesteResultados = simularPlayIn(timesLeste);

      const confrontosOeste = gerarConfrontosPlayoffs(timesOeste, playInOesteResultados);
      const confrontosLeste = gerarConfrontosPlayoffs(timesLeste, playInLesteResultados);

      const semifinalistasOeste = confrontosOeste.map(confronto => simularJogo(confronto.time1, confronto.time2));
      const finalistasOeste = [
        simularJogo(semifinalistasOeste[0], semifinalistasOeste[1]),
        simularJogo(semifinalistasOeste[2], semifinalistasOeste[3]),
      ];
      const campeaoOeste = simularJogo(finalistasOeste[0], finalistasOeste[1]);

      const semifinalistasLeste = confrontosLeste.map(confronto => simularJogo(confronto.time1, confronto.time2));
      const finalistasLeste = [
        simularJogo(semifinalistasLeste[0], semifinalistasLeste[1]),
        simularJogo(semifinalistasLeste[2], semifinalistasLeste[3]),
      ];
      const campeaoLeste = simularJogo(finalistasLeste[0], finalistasLeste[1]);

      const campeaoNBA = simularJogo(campeaoOeste, campeaoLeste);

      setConfrontosOeste(confrontosOeste);
      setConfrontosLeste(confrontosLeste);
      setSemifinalistasOeste(semifinalistasOeste);
      setSemifinalistasLeste(semifinalistasLeste);
      setFinalistasOeste(finalistasOeste);
      setFinalistasLeste(finalistasLeste);
      setCampeaoOeste(campeaoOeste);
      setCampeaoLeste(campeaoLeste);
      setPlayInOeste(playInOesteResultados);
      setPlayInLeste(playInLesteResultados);
      setVencedorNBA(campeaoNBA);
    }
  };

  // Função para simular o Play-In de uma conferência
  const simularPlayIn = (timesConferencia) => {
    const timesPlayIn = timesConferencia.slice(6, 10); // Pega os times das posições 7 a 10

    const vencedor7vs8 = simularJogo(timesPlayIn[0], timesPlayIn[1]);
    const perdedor7vs8 = vencedor7vs8 === timesPlayIn[0] ? timesPlayIn[1] : timesPlayIn[0];

    const vencedor9vs10 = simularJogo(timesPlayIn[2], timesPlayIn[3]);

    const vencedorFinal = simularJogo(perdedor7vs8, vencedor9vs10);

    return {
      time7: timesPlayIn[0], // Time na 7ª posição
      time8: timesPlayIn[1], // Time na 8ª posição
      time9: timesPlayIn[2], // Time na 9ª posição
      time10: timesPlayIn[3], // Time na 10ª posição
      vencedor7vs8,
      vencedor9vs10,
      perdedor7vs8,
      vencedorFinal,
    };
  };

  const simularJogo = (time1, time2) => {
    let vitoriasTime1 = Math.floor(Math.random() * 4);
    let vitoriasTime2 = Math.floor(Math.random() * 4);

    if(vitoriasTime1 == vitoriasTime2){
      let tent = 0;

      while((vitoriasTime1 == vitoriasTime2) && tent < 100){
        vitoriasTime1 = Math.floor(Math.random() * 4);
        vitoriasTime2 = Math.floor(Math.random() * 4);
      }
    }
    
    if(vitoriasTime1 > vitoriasTime2) {
      return time1;
    } else {
      return time2;
    }
  };

  // Função para gerar os confrontos dos playoffs
  const gerarConfrontosPlayoffs = (timesConferencia, playInResultados) => {
    const timesPlayoffs = timesConferencia.slice(0, 6);

    timesPlayoffs.push(playInResultados.vencedor7vs8);
    timesPlayoffs.push(playInResultados.vencedorFinal);

    const confrontos = [
      { time1: timesPlayoffs[0], time2: timesPlayoffs[7] },
      { time1: timesPlayoffs[1], time2: timesPlayoffs[6] },
      { time1: timesPlayoffs[2], time2: timesPlayoffs[5] },
      { time1: timesPlayoffs[3], time2: timesPlayoffs[4] },
    ];

    return confrontos;
  };

  // Função para renderizar um confronto
  const renderConfronto = (time1, time2) => (
    <View style={styles.confrontoContainer}>
      <Image source={imagensTimes[time1.nome]} style={styles.imagemTime} />
      <Text style={styles.nomeTime}>{time1.nome}</Text>
      <Text style={styles.vs}>vs</Text>
      <Image source={imagensTimes[time2.nome]} style={styles.imagemTime} />
      <Text style={styles.nomeTime}>{time2.nome}</Text>
    </View>
  );

  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.titulo}>Playoffs</Text>

        {playoffsGeradosStatus ? (
          <>
            <View style={styles.conferenciaContainer}>
              <Text style={styles.subtitulo}>Resultados do Play-In - Conferência Oeste</Text>
              <Text style={styles.texto}>
                {playInOeste.time7?.nome} 7° vs {playInOeste.time8?.nome} 8°: {playInOeste.vencedor7vs8?.nome} é o 7°!
              </Text>
              <Text style={styles.texto}>
                {playInOeste.time9?.nome} 9° vs {playInOeste.time10?.nome} 10°: {playInOeste.vencedor9vs10?.nome} vai jogar contra {playInOeste.perdedor7vs8?.nome}!
              </Text>
              <Text style={styles.texto}>
                {playInOeste.perdedor7vs8?.nome} vs {playInOeste.vencedor9vs10?.nome}: {playInOeste.vencedorFinal?.nome} é o 8°!
              </Text>
            </View>

            <View style={styles.conferenciaContainer}>
              <Text style={styles.subtitulo}>Resultados do Play-In - Conferência Leste</Text>
              <Text style={styles.texto}>
                {playInLeste.time7?.nome} 7° vs {playInLeste.time8?.nome} 8°: {playInLeste.vencedor7vs8?.nome} é o 7°!
              </Text>
              <Text style={styles.texto}>
                {playInLeste.time9?.nome} 9° vs {playInLeste.time10?.nome} 10°: {playInLeste.vencedor9vs10?.nome} vai jogar contra {playInLeste.perdedor7vs8?.nome}!
              </Text>
              <Text style={styles.texto}>
                {playInLeste.perdedor7vs8?.nome} vs {playInLeste.vencedor9vs10?.nome}: {playInLeste.vencedorFinal?.nome} é o 8°!
              </Text>
            </View>

            <View style={styles.fasesContainer}>
              <View style={styles.faseContainer}>
                <Text style={styles.subtitulo}>Quartas de Final - Oeste</Text>
                {confrontosOeste.map((confronto, index) => (
                  <View key={index} style={styles.confrontoContainer}>
                    {renderConfronto(confronto.time1, confronto.time2)}
                  </View>
                ))}
              </View>

              <View style={styles.faseContainer}>
                <Text style={styles.subtitulo}>Semifinais - Oeste</Text>
                {semifinalistasOeste.length > 0 && (
                  <>
                    {renderConfronto(semifinalistasOeste[0], semifinalistasOeste[1])}
                    {renderConfronto(semifinalistasOeste[2], semifinalistasOeste[3])}
                  </>
                )}
              </View>

              <View style={styles.faseContainer}>
                <Text style={styles.subtitulo}>Final - Oeste</Text>
                {finalistasOeste.length > 0 && (
                  <>
                    {renderConfronto(finalistasOeste[0], finalistasOeste[1])}
                  </>
                )}
              </View>
            </View>

            <View style={styles.fasesContainer}>
              <View style={styles.faseContainer}>
                <Text style={styles.subtitulo}>Quartas de Final - Leste</Text>
                {confrontosLeste.map((confronto, index) => (
                  <View key={index} style={styles.confrontoContainer}>
                    {renderConfronto(confronto.time1, confronto.time2)}
                  </View>
                ))}
              </View>

              <View style={styles.faseContainer}>
                <Text style={styles.subtitulo}>Semifinais - Leste</Text>
                {semifinalistasLeste.length > 0 && (
                  <>
                    {renderConfronto(semifinalistasLeste[0], semifinalistasLeste[1])}
                    {renderConfronto(semifinalistasLeste[2], semifinalistasLeste[3])}
                  </>
                )}
              </View>

              <View style={styles.faseContainer}>
                <Text style={styles.subtitulo}>Final - Leste</Text>
                {finalistasLeste.length > 0 && (
                  <>
                    {renderConfronto(finalistasLeste[0], finalistasLeste[1])}
                  </>
                )}
              </View>
            </View>

            <View style={styles.faseContainer}>
              <Text style={styles.subtitulo}>NBA Finals</Text>
              {campeaoOeste && campeaoLeste && (
                <>
                  {renderConfronto(campeaoOeste, campeaoLeste)}
                </>
              )}
            </View>

            <Button title="Simular Playoffs" onPress={simularPlayoffsCompleto} />

            {vencedorNBA && (
              <View style={styles.vencedorContainer}>
                <Text style={styles.vencedorTexto}>Vencedor da NBA Finals:</Text>
                <Image source={imagensTimes[vencedorNBA.nome]} style={styles.imagemVencedor} />
                <Text style={styles.nomeVencedor}>{vencedorNBA.nome}</Text>
              </View>
            )}
          </>
        ) : (
          <Text style={styles.mensagem}>Clique em "Playoffs" na tela de Classificação para gerar os confrontos.</Text>
        )}
      </View>
    </ScrollView>
  );
};

// Estilos da tela de playoffs
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  conferenciaContainer: {
    marginBottom: 20,
  },
  subtitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  fasesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  faseContainer: {
    flex: 1,
    marginRight: 10,
  },
  confrontoContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: 20,
  },
  imagemTime: {
    width: 50,
    height: 50,
    marginBottom: 10,
  },
  nomeTime: {
    fontSize: 16,
  },
  vs: {
    fontSize: 16,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  vencedorContainer: {
    alignItems: 'center',
    marginTop: 20,
  },
  vencedorTexto: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  imagemVencedor: {
    width: 100,
    height: 100,
    marginTop: 10,
  },
  nomeVencedor: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 10,
  },
  mensagem: {
    fontSize: 18,
    textAlign: 'center',
    marginTop: 20,
  },
  texto: {
    fontSize: 16,
    marginBottom: 10,
  },
});

export default TelaPlayoffs;