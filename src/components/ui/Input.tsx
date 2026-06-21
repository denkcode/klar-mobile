import React from "react";
import {
  TextInput,
  TextInputProps,
  StyleSheet,
} from "react-native";
import { cssInterop } from "nativewind";

type InputProps = TextInputProps;

export function Input({ style, ...props }: InputProps) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholderTextColor="івф#9CA3AF"
      {...props}
    />
  );
}
cssInterop(Input, {
  className: {
    target: "style",
  },
});

const styles = StyleSheet.create({
  input: {
    height: 48,
    width: "100%",
    borderWidth: 1,
    borderColor: "#D4D4D8",
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 16,
    backgroundColor: "#FFFFFF",
  },
});