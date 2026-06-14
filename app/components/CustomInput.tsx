import React from "react";
import { StyleSheet, TextInput } from "react-native";

export default function CustomInput(props: any) {
  return (
    <TextInput
      {...props}
      style={styles.input}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
  },
});