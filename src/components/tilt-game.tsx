import { useAccelerometer } from "@/hooks/use-acclerometer";
import { StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function TiltGame() {
  const insets = useSafeAreaInsets();
  const { available, x, y, z } = useAccelerometer();
  return (
    <View>
      <Text>Hello</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0b1220",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },

  title: {
    color: "#f8fafc",
    fontSize: 26,
    fontWeight: "700",
  },

  subtitle: {
    color: "#94a3b8",
    fontSize: 14,
    marginTop: 6,
    lineHeight: 20,
  },

  sensorBox: {
    marginTop: 16,
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#1e",
  },
});
