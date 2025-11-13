# 🔴 MeuAppPaper - Pokémon Explorer

Um aplicativo mobile moderno para explorar e descobrir Pokémons, construído com React Native, Expo e Material Design.

![React Native](https://img.shields.io/badge/React%20Native-0.81.5-61dafb?logo=react)
![Expo](https://img.shields.io/badge/Expo-54.0.23-000000?logo=expo)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178c6?logo=typescript)
![React Navigation](https://img.shields.io/badge/React%20Navigation-7.1.19-000000)

## 📋 Sobre o Projeto

MeuAppPaper é um aplicativo de catálogo de Pokémons que permite:

- 🏠 **Explorar Pokémons** - Navegue pela lista completa de Pokémons
- 🔍 **Visualizar Detalhes** - Veja informações detalhadas de cada Pokémon
- ⭐ **Favoritos** - Marque seus Pokémons favoritos (persistidos localmente)
- 📱 **Interface Moderna** - Desenvolvido com React Native Paper para um design Material Design 3

## 🛠️ Tech Stack

### Dependências Principais

- **React Native** - Framework para desenvolvimento mobile
- **Expo** - Plataforma para desenvolvimento rápido com React Native
- **React Navigation** - Gerenciamento de navegação com suporte a Bottom Tabs e Stack
- **React Native Paper** - Componentes UI com Material Design
- **AsyncStorage** - Persistência de dados local
- **TypeScript** - Tipagem estática

### Dependências de Desenvolvimento

- **TypeScript** - Linguagem tipada para melhor qualidade de código
- **@types/react** - Tipos TypeScript para React

## 📁 Estrutura do Projeto

```
MeuAppPaper/
├── src/
│   └── screens/
│       ├── HomeScreen.tsx        # Tela inicial com lista de Pokémons
│       ├── DetailScreen.tsx      # Tela de detalhes do Pokémon
│       └── FavoriteScreen.tsx    # Tela de Pokémons favoritos
├── assets/                       # Imagens e ícones
├── App.tsx                       # Componente raiz e navegação
├── index.ts                      # Ponto de entrada
├── app.json                      # Configuração Expo
├── tsconfig.json                 # Configuração TypeScript
├── package.json                  # Dependências do projeto
└── README.md                     # Este arquivo
```

## 🚀 Como Começar

### Pré-requisitos

- Node.js (v18 ou superior)
- npm ou yarn
- Expo CLI instalado globalmente (opcional)

### Instalação

1. **Clone o repositório**

   ```bash
   git clone <seu-repositorio>
   cd MeuAppPaper
   ```

2. **Instale as dependências**

   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Inicie o servidor de desenvolvimento**
   ```bash
   npm start
   # ou
   yarn start
   ```

### Executar em Diferentes Plataformas

```bash
# Executar em Android
npm run android

# Executar em iOS
npm run ios

# Executar na Web
npm run web

# Executar com Expo Go
npm start
```

## 📱 Principais Funcionalidades

### Home Screen

- Lista de Pokémons com scroll infinito
- Busca e filtros
- Navegação para detalhes ao tocar em um Pokémon

### Detail Screen

- Informações detalhadas do Pokémon
- Imagem do Pokémon
- Estatísticas (HP, Ataque, Defesa, etc.)
- Botão para adicionar/remover de favoritos

### Favorite Screen

- Lista de Pokémons marcados como favoritos
- Dados persistidos no AsyncStorage
- Gerenciamento de favoritos

## 🎨 Design

O projeto utiliza **React Native Paper** para implementar Material Design 3, garantindo uma interface consistente e moderna em todas as plataformas (Android, iOS e Web).

## 💾 Persistência de Dados

Os Pokémons favoritos são persistidos localmente utilizando **AsyncStorage**, permitindo que os dados sejam mantidos mesmo após fechar o aplicativo.

## 📚 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento Expo
- `npm run android` - Executa o aplicativo no emulador/dispositivo Android
- `npm run ios` - Executa o aplicativo no simulador/dispositivo iOS
- `npm run web` - Executa o aplicativo na web

## 🌐 Plataformas Suportadas

- ✅ Android
- ✅ iOS
- ✅ Web

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo LICENSE para mais detalhes.

## 👨‍💻 Autor

Desenvolvido com ❤️

## 📞 Contato e Suporte

Para reportar bugs ou sugerir funcionalidades, abra uma issue no repositório.

---

**Aproveite a exploração de Pokémons! 🎮**
