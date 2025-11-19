import React from "react";
import { View, Text, Image, StyleSheet } from "react-native";

export default function MemoryCard({ memory }) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: memory.image }} style={styles.image} />
      <Text style={styles.title}>{memory.title}</Text>
      <Text style={styles.desc}>{memory.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 10,
    marginVertical: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  image: { width: "100%", height: 150, borderRadius: 10 },
  title: { fontWeight: "bold", fontSize: 16, marginTop: 5 },
  desc: { fontSize: 14, color: "#555", marginTop: 3 },
});
