import PostItImage from "@/assets/images/pngwing.com.png";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useRef } from "react";
import {
  Animated,
  Dimensions,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width } = Dimensions.get("window");

export default function HomeScreen() {
  const router = useRouter();
  const scale = useRef(new Animated.Value(1)).current;

  const onPressIn = () =>
    Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start();
  const onPressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.background} pointerEvents="none">
        <View style={styles.accentCircleLarge} />
        <View style={styles.accentCircleSmall} />
      </View>

      <View style={styles.container}>
        <View style={styles.card}>
          <Image source={PostItImage} style={styles.image} resizeMode="cover" />
          <Text style={styles.title}>Notes App</Text>
          <Text style={styles.subtitle}>
            Write it down — because memory is for machines.
          </Text>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.button}
            onPress={() => router.push("/notes")}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
          >
            <Animated.View
              style={{
                flexDirection: "row",
                alignItems: "center",
                transform: [{ scale }],
              }}
            >
              <Ionicons
                name="book"
                size={18}
                color="#fff"
                style={{ marginRight: 8 }}
              />
              <Text style={styles.buttonText}>View Notes</Text>
            </Animated.View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#f7fbf8" },
  background: {
    ...StyleSheet.absoluteFillObject,
    alignItems: "center",
    justifyContent: "center",
  },
  accentCircleLarge: {
    position: "absolute",
    top: -width * 0.25,
    right: -width * 0.2,
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: "rgba(92, 173, 116, 0.12)",
    transform: [{ rotate: "15deg" }],
  },
  accentCircleSmall: {
    position: "absolute",
    bottom: -width * 0.25,
    left: -width * 0.25,
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: "rgba(72, 139, 95, 0.08)",
  },
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "92%",
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 28,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 20,
    elevation: 8,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 14,
    marginBottom: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#163a1f",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: "#526a57",
    textAlign: "center",
    marginBottom: 18,
  },
  button: {
    backgroundColor: "#34b27a",
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: 999,
    alignItems: "center",
    shadowColor: "#34b27a",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.18,
    shadowRadius: 20,
    elevation: 6,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});
