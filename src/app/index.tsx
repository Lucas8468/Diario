import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, Alert, StyleSheet, Platform } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as FileSystem from 'expo-file-system';

// Ignora a restrição de plataforma do TypeScript de forma segura
const StorageAccessFramework = (FileSystem as any).StorageAccessFramework;

interface RouteParams {
  route: {
    params: {
      diarioId: string;
      diarioNome: string;
    };
  };
}

export default function EscreverDiario({ route }: RouteParams) {
  const { diarioId, diarioNome } = route?.params || { diarioId: "diario_padrao", diarioNome: "Meu Diário" };
  const [textoPagina, setTextoPagina] = useState("");

  useEffect(() => {
    const carregarTextoSalvo = async () => {
      try {
        const textoSalvo = await AsyncStorage.getItem(`@diario_conteudo:${diarioId}`);
        if (textoSalvo !== null) {
          setTextoPagina(textoSalvo);
        }
      } catch (error) {
        console.error("Erro ao carregar o texto", error);
      }
    };

    carregarTextoSalvo();
  }, [diarioId]);

  const salvarPagina = async () => {
    try {
      // 1. Salva internamente no dispositivo
      await AsyncStorage.setItem(`@diario_conteudo:${diarioId}`, textoPagina);

      // 2. Validação de plataforma (StorageAccessFramework só roda no Android)
      if (Platform.OS !== 'android') {
        Alert.alert("Aviso", "A escolha de pastas nativa só está disponível no Android neste exemplo.");
        return;
      }

      // 3. Abre o gerenciador nativo para o usuário escolher a pasta de destino
      const permissions = await StorageAccessFramework.requestDirectoryPermissionsAsync();
      
      if (!permissions.granted) {
        Alert.alert("Aviso", "Você precisa escolher uma pasta para salvar o arquivo.");
        return;
      }

      // 4. Cria o arquivo .txt na pasta selecionada
      const uriArquivo = await StorageAccessFramework.createFileAsync(
        permissions.directoryUri,
        diarioNome,
        'text/plain'
      );

      // 5. Escreve o conteúdo do diário no arquivo criado
      await FileSystem.writeAsStringAsync(uriArquivo, textoPagina, {
        encoding: FileSystem.EncodingType.UTF8,
      });

      Alert.alert("Sucesso", "Arquivo gravado na pasta selecionada!");

    } catch (error) {
      Alert.alert("Erro", "Não foi possível salvar o arquivo.");
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.tituloDiario}>{diarioNome}</Text>
      <Text style={styles.subtitulo}>O que aconteceu hoje?</Text>

      <TextInput
        placeholder="Comece a escrever aqui sua história..."
        value={textoPagina}
        onChangeText={setTextoPagina}
        style={styles.inputTexto}
        multiline
        textAlignVertical="top"
      />

      <TouchableOpacity style={styles.botaoSalvar} onPress={salvarPagina}>
        <Text style={styles.textoBotao}>Salvar Anotação</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  tituloDiario: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  subtitulo: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  inputTexto: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#eee",
    padding: 15,
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    marginBottom: 20,
  },
  botaoSalvar: {
    borderWidth: 1,
    borderColor: "#000",
    padding: 15,
    borderRadius: 5,
    alignItems: "center",
  },
  textoBotao: {
    color: "#000",
    fontWeight: "bold",
  },
});
