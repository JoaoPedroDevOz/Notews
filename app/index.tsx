import React from "react";
import { View, Text, StyleSheet, Pressable, Image, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import * as Animatable from "react-native-animatable";

const backgroundImage = "@/assets/images/background-tela-inicial.webp";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.backgroundContainer}>
        <Image
          style={styles.image}
          source={require(backgroundImage)}
          resizeMode="cover"
        />
      </View>

      <Animatable.View style={styles.content} animation="fadeInUp">
        <View>
          <Text style={styles.title}>BEM-VINDO</Text>
          <Text style={styles.subtitle}>
            Crie história, metas e seus objetivos
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.navigate("/screens/login")}
        >
          <Text style={styles.buttonText}>Continue</Text>
          <Ionicons name="arrow-forward" size={16} color="#fff" />
        </TouchableOpacity>
      </Animatable.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  backgroundContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "100%",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  content: {
    flex: 1,
    justifyContent: "flex-start",
    marginTop: "115%",
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#111",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: "#555",
    maxWidth: 250,
  },
  button: {
    position: "absolute",
    bottom: 60,
    right: 24,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "#1E5067",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 50,
  },
  buttonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "500",
  },
});
