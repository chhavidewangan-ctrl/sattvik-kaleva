import { View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function Background({ children }: any) {
  return (
    <LinearGradient
      colors={["#FFF4E6", "#FFE0B2"]}
      style={{ flex: 1 }}
    >
      {/* Decorative circles */}
      <View
        style={{
          position: "absolute",
          top: -60,
          left: -40,
          width: 180,
          height: 180,
          borderRadius: 90,
          backgroundColor: "rgba(255,165,0,0.25)",
        }}
      />

      <View
        style={{
          position: "absolute",
          bottom: -50,
          right: -40,
          width: 220,
          height: 220,
          borderRadius: 110,
          backgroundColor: "rgba(255,183,77,0.35)",
        }}
      />

      <View
        style={{
          position: "absolute",
          top: "40%",
          right: -60,
          width: 140,
          height: 140,
          borderRadius: 70,
          backgroundColor: "rgba(255,204,128,0.3)",
        }}
      />

      {children}
    </LinearGradient>
  );
}
