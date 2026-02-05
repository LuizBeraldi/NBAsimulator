# 🏀 NBA Simulator App

Aplicativo mobile desenvolvido com **React Native + Expo** que simula uma temporada completa da **NBA**, permitindo visualizar **times, confrontos, classificação, Play-In e Playoffs**, com geração automática de resultados.

---

## 📱 Funcionalidades

### 🔹 Times
- Lista com todos os **30 times da NBA**
- Busca por nome do time
- Logos oficiais
- Acesso aos confrontos de cada equipe

---

### 🔹 Confrontos
- Mostra todos os adversários do time selecionado
- Exibe informações detalhadas:
  - Cidade
  - Estado
  - Estádio
  - Número de títulos
- 📍 Usa **geolocalização do usuário** para calcular a distância até o estádio

---

### 🔹 Classificação
- Tabela separada por:
  - Conferência Oeste
  - Conferência Leste
- Exibe:
  - Vitórias
  - Derrotas
  - Posição no ranking
- Destaques visuais:
  - 🟢 Top 6 → Playoffs diretos
  - 🔵 7º ao 10º → Play-In
- Funcionalidades:
  - Zerar classificação
  - Randomizar temporada (82 jogos por time)
  - Gerar Playoffs automaticamente

---

### 🔹 Playoffs
Simulação completa de:
- Play-In
- Quartas de Final
- Semifinais
- Final de Conferência
- NBA Finals
- Campeão da NBA 🏆

Os resultados são gerados automaticamente a cada simulação.

---

## 🚀 Tecnologias utilizadas

- React Native
- Expo
- React Navigation
- JavaScript (ES6+)
- Expo Location (GPS)
