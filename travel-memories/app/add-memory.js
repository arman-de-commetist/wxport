import React, { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { collection, addDoc } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase";
import * as Location from "expo-location";
import { useRouter } from "expo-router";

export default function AddMemory() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [location, setLocation] = useState(null);
  const router = useRouter();

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.5 });
    if (!result.canceled) setImage(result.assets[0].uri);
  };

  const getLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Ошибка", "Нет доступа к геолокации");
      return;
    }
    const loc = await Location.getCurrentPositionAsync({});
    setLocation(loc.coords);
  };

  const saveMemory = async () => {
    if (!title || !description || !image || !location) {
      Alert.alert("Ошибка", "Заполните все поля");
      return;
    }

    const response = await fetch(image);
    const blob = await response.blob();
    const imageRef = ref(storage, `images/${Date.now()}`);
    await uploadBytes(imageRef, blob);
    const url = await getDownloadURL(imageRef);

    await addDoc(collection(db, "memories"), {
      title,
      description,
      image: url,
      latitude: location.latitude,
      longitude: location.longitude,
      createdAt: Date.now(),
    });

    Alert.alert("Готово", "Воспоминание добавлено");
    router.push("/");
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Название" value={title} onChangeText={setTitle} style={styles.input} />
      <TextInput placeholder="Описание" value={description} onChangeText={setDescription} style={styles.input} />
      <Button title="Выбрать фото" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={{ width: 200, height: 200, marginVertical: 10 }} />}
      <Button title="Получить локацию" onPress={getLocation} />
      <Button title="Сохранить память" onPress={saveMemory} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, borderColor: "#ccc", padding: 10, marginVertical: 10, borderRadius: 5 },
});
