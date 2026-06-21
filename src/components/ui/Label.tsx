import React from "react";
import { Text, TextProps, StyleSheet } from "react-native";
import { cssInterop } from 'nativewind'

interface LabelProps extends TextProps {}

export function Label({
  style,
  children,
  ...props
}: LabelProps) {
  return (
    <Text style={[styles.label, style]} {...props}>
      {children}
    </Text>
  );
}

cssInterop(Label, {
  className: {
    target: "style",
  },
});

const styles = StyleSheet.create({
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 6,
  },
});