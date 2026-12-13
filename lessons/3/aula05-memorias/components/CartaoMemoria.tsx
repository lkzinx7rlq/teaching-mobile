
import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { criarLegenda } from "../src/dominio";
import type { Memoria } from "../src/dominio";

type CartaoMemoriaProps = {
  memoria: Memoria;
  selecionada: boolean;
  aoSelecionar: (id: number) => void;
};

export function CartaoMemoria({
  memoria,
  selecionada,
  aoSelecionar,
}: CartaoMemoriaProps) {
  return (
    <Pressable
      onPress={() => aoSelecionar(memoria.id)}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={`${memoria.titulo}. ${criarLegenda(memoria)}`}
      accessibilityHint="Toque para visualizar ou fechar os detalhes desta memória."
      accessibilityState={{ selected: selecionada }}
      style={({ pressed }) => [
        styles.cartao,
        selecionada && styles.cartaoSelecionado,
        pressed && styles.cartaoPressionado,
      ]}
    >
      <View style={styles.conteudo}>
        <Image
          source={require("../assets/images/arquivo-didatico.png")}
          style={styles.imagem}
          resizeMode="cover"
          accessibilityLabel="Imagem ilustrativa da memória"
        />

        <View style={styles.textos}>
          <Text style={styles.titulo}>{memoria.titulo}</Text>

          <Text style={styles.legenda}>
            {criarLegenda(memoria)}
          </Text>

          <Text style={styles.acao}>
            {selecionada ? "Toque para fechar" : "Toque para conhecer"}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  cartao: {
    backgroundColor: "#FFFFFF",
    borderColor: "#CBD5E1",
    borderWidth: 2,
    borderRadius: 14,
    padding: 18,
    marginBottom: 14,
    minHeight: 48,
    elevation: 2,
  },
  conteudo: {
    flexDirection: "column",
    alignItems: "stretch",
    gap: 10,
  },
  textos: {
    flex: 1,
    gap: 6,
  },
  imagem: {
    width: "100%",
    height: 140,
    borderRadius: 10,
  },
  cartaoSelecionado: {
    backgroundColor: "#F0FDF4",
    borderColor: "#166534",
  },
  cartaoPressionado: {
    opacity: 0.7,
    transform: [{ scale: 0.98 }],
  },
  titulo: {
    color: "#0F172A",
    fontSize: 18,
    fontWeight: "700",
  },
  legenda: {
    color: "#475569",
    fontSize: 14,
    marginTop: 6,
  },
  acao: {
    color: "#166534",
    fontSize: 14,
    fontWeight: "700",
    marginTop: 12,
  },
});
