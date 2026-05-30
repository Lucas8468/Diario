# 📔 DiarioApp

Um aplicativo de diário pessoal leve, minimalista e focado em privacidade, desenvolvido com React Native e Expo. O diferencial do projeto é dar controle total ao usuário sobre seus dados, permitindo exportar e salvar os relatos em arquivos de texto (`.txt`) no local de sua escolha.
![Demonstração do Aplicativo](./Captura%20de%20tela%202026-05-30%20050741.png)
## 🚀 Funcionalidades

- **Escrita Intuitiva:** Interface simples para criar, editar e visualizar notas diárias.
- **Armazenamento Local:** Histórico salvo no próprio dispositivo de forma offline.
- **Controle de Dados:** Liberdade para escolher a pasta local ou serviço de nuvem (Google Drive, iCloud, OneDrive) para salvar o arquivo `.txt` do diário.
- **Multiplataforma:** Compatível com Android e iOS.

## 🛠️ Tecnologias Utilizadas

- [React Native](https://reactnative.dev) - Framework para desenvolvimento mobile nativo.
- [Expo](https://expo.dev) - Plataforma e ecossistema de ferramentas para React Native.
- [Expo FileSystem](https://expo.dev) - Manipulação de arquivos locais e geração do `.txt`.
- [Expo Sharing](https://expo.dev) / DocumentPicker - Permite ao usuário escolher o destino do arquivo.

## 📦 Como Executar o Projeto

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/Lucas8468/Diario.git
   ```

2. **Instale as dependências:**
   ```bash
   cd diario
   npm install
   # ou
   yarn install
   ```

3. **Inicie o servidor do Expo:**
   ```bash
   npx expo start
   ```

4. **Execute no dispositivo:**
   - Escaneie o QR Code com o aplicativo **Expo Go** (Android/iOS).
   - Ou pressione `a` para rodar no emulador Android / `i` para o simulador iOS.




