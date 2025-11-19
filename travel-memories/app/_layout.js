import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Карта воспоминаний" }} />
      <Stack.Screen name="add-memory" options={{ title: "Добавить воспоминание" }} />
    </Stack>
  );
}
