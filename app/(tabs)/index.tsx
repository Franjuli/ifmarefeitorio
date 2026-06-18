import { Image, StyleSheet, View } from "react-native";

import ParallaxScrollView from "@/components/parallax-scroll-view";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "#a3e2c9", dark: "#2e7d32" }}
      headerImage={
        <Image
          source={require("@/assets/images/partial-react-logo.png")}
          style={styles.reactLogo}
        />
      }
    >
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Refeitório IFMA 🍽️</ThemedText>
        <ThemedText type="subtitle" style={styles.subtituloCampus}>
          Campus Timon
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.boasVindasContainer}>
        <ThemedText style={styles.boasVindasTitulo}>
          Bem-vindo ao Refeitório IFMA!
        </ThemedText>

        <ThemedText style={styles.boasVindasTexto}>
          Desejamos uma ótima refeição.{"\n"}Confira o cardápio disponível para
          hoje.
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle" style={styles.diaSemana}>
          📅 Cardápio de Hoje: Quarta-feira
        </ThemedText>
      </ThemedView>

      <View style={[styles.card, styles.cardAlmoco]}>
        <View style={styles.containerTexto}>
          <ThemedText type="subtitle" style={styles.tituloSecao}>
            Almoço (11:30 - 13:30) ☀️
          </ThemedText>

          <ThemedText style={styles.textoCardapio}>
            • Arroz Branco {"\n"}• Feijão Carioca {"\n"}• Frango Grelhado ou
            Omelete {"\n"}• Salada de Alface e Legumes {"\n"}• Suco de Caju
          </ThemedText>
        </View>

        <View style={styles.containerImagens}>
          <Image
            source={{
              uri: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg",
            }}
            style={styles.imagem}
          />
        </View>
      </View>

      <View style={[styles.card, styles.cardJantar]}>
        <View style={styles.containerTexto}>
          <ThemedText type="subtitle" style={styles.tituloSecao}>
            Jantar (18:00 - 19:30) 🌙
          </ThemedText>

          <ThemedText style={styles.textoCardapio}>
            • Sopa de Legumes com Carne {"\n"}• Torradas Integral {"\n"}• Suco
            de Laranja
          </ThemedText>
        </View>

        <View style={styles.containerImagens}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
            }}
            style={styles.imagem}
          />
        </View>
      </View>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "column",
    alignItems: "center",
    gap: 4,
    marginTop: 10,
  },

  subtituloCampus: {
    color: "#555",
    fontSize: 16,
  },

  stepContainer: {
    gap: 8,
    marginBottom: 8,
    paddingHorizontal: 20,
    alignItems: "center",
  },

  diaSemana: {
    fontWeight: "bold",
    color: "#2e7d32",
  },

  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
    opacity: 0.4,
  },

  tituloSecao: {
    fontWeight: "bold",
    color: "#1b5e20",
    marginBottom: 8,
  },

  textoCardapio: {
    fontSize: 15,
    lineHeight: 22,
    color: "#333",
    textAlign: "left",
  },

  card: {
    padding: 20,
    borderRadius: 15,
    marginHorizontal: 20,
    marginVertical: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",

    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  cardAlmoco: {
    backgroundColor: "#e8f5e9",
    borderLeftWidth: 5,
    borderLeftColor: "#4caf50",
  },

  cardJantar: {
    backgroundColor: "#f1f8e9",
    borderLeftWidth: 5,
    borderLeftColor: "#8bc34a",
  },

  containerTexto: {
    flex: 1,
    paddingRight: 10,
  },

  containerImagens: {
    justifyContent: "center",
    alignItems: "center",
  },

  imagem: {
    width: 260,
    height: 180,
    borderRadius: 10,
  },
});
