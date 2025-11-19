import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { useRouter } from "expo-router";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase"; // убедись, что путь правильный

export default function HomeScreen() {
  const router = useRouter();
  const [memories, setMemories] = useState([]);

  useEffect(() => {
    async function fetchMemories() {
      try {
        const querySnapshot = await getDocs(collection(db, "memories"));
        const data = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setMemories(data);
      } catch (error) {
        console.error("Ошибка при получении данных:", error);
      }
    }
    fetchMemories();
  }, []);

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={{ flex: 1 }}
        initialRegion={{
          latitude: 51.5074,
          longitude: 0.1278,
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
        onPress={() => router.push("/add-memory")} // путь должен соответствовать файлу в app/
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
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 50,
    elevation: 5,
  },
});
