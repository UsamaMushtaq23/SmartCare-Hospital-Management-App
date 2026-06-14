import React, { useState } from "react";

import {
    StyleSheet,
    Text,
    View
} from "react-native";

import { router } from "expo-router";

import CustomInput from "./components/CustomInput";

import CustomButton from "./components/CustomButton";

export default function Login() {
  const [email, setEmail] = useState("");

  const [password, setPassword] =
    useState("");

  return (
    <View style={styles.container}>
      <Text style={styles.icon}>🏥</Text>

      <Text style={styles.title}>
        SmartCare
      </Text>

      <Text style={styles.subtitle}>
        Hospital Management System
      </Text>

      <CustomInput
        placeholder="Email"

        value={email}

        onChangeText={setEmail}
      />

      <CustomInput
        placeholder="Password"

        secureTextEntry

        value={password}

        onChangeText={setPassword}
      />

      <CustomButton
        title="LOGIN"

        onPress={() =>
          router.replace("/home")
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    justifyContent: "center",

    padding: 25,

    backgroundColor: "#EAF3FF",
  },

  icon: {
    fontSize: 70,

    textAlign: "center",
  },

  title: {
    textAlign: "center",

    fontSize: 32,

    fontWeight: "bold",

    color: "#1565C0",
  },

  subtitle: {
    textAlign: "center",

    marginBottom: 30,

    color: "gray",
  },
});