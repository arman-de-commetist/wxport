// HomeScreen.js
import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useRouter } from "expo-router";

// импортируем массив, а не компонент
import { memories } from "./memories";

export default function HomeScreen() {
  const router = useRouter();

  
  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 48.8566,
          longitude: 2.3522,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {memories.map(mem => (
          <Marker
            key={mem.id}
            coordinate={{ latitude: mem.latitude, longitude: mem.longitude }}
            title={mem.title}
            description={mem.description}
          />
        ))}
      </MapView>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/add-memory")}
      >
        <Text style={{ color: "white" }}>Добавить память</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    position: "absolute",
    bottom: 50,
    right: 20,
    backgroundColor: "#2196F3",
    padding: 15,
    borderRadius: 50,
    elevation: 5,
  },
});




export const memories = [
  {
    id: "1",
    title: "Париж",
    description: "Поездка в Париж",
    latitude: 48.8566,
    longitude: 2.3522,
  },
  {
    id: "2",
    title: "Барселона",
    description: "Отпуск в Барселоне",
    latitude: 41.3851,
    longitude: 2.1734,
  },
];
