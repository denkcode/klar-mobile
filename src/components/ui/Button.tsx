import React from "react";
import {
    ActivityIndicator,
    Pressable,
    PressableProps,
    PressableStateCallbackType,
    StyleSheet,
    Text,
} from "react-native";
import { cssInterop } from "nativewind";

type ButtonVariant =
  | "default"
  | "outline"
  | "secondary"
  | "ghost"
  | "destructive";

type ButtonSize = "xs" | "sm" | "default" | "lg";

type ButtonProps = PressableProps & {
  title: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
};

export function Button({
  title,
  variant = "default",
  size = "default",
  loading = false,
  style,
  ...props
}: ButtonProps) {
  const combinedStyle: any | ((state: PressableStateCallbackType) => any) =
    typeof style === "function"
      ? (state: PressableStateCallbackType) => [
          styles.base,
          variants[variant],
          sizes[size],
          style(state),
        ]
      : [styles.base, variants[variant], sizes[size], style];

  return (
    <Pressable
      style={combinedStyle}
      disabled={loading || props.disabled}
      {...props}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={[styles.text, textVariants[variant]]}>{title}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  text: {
    fontSize: 16,
    fontWeight: "600",
  },
});

const variants = StyleSheet.create({
  default: {
    backgroundColor: "#B5E44B",
  },

  outline: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#dcdcdc",
  },

  secondary: {
    backgroundColor: "#f3f4f6",
  },

  ghost: {
    backgroundColor: "transparent",
  },

  destructive: {
    backgroundColor: "#ef4444",
  },
});

const textVariants = StyleSheet.create({
  default: {
    color: "#000",
  },

  outline: {
    color: "#000",
  },

  secondary: {
    color: "#000",
  },

  ghost: {
    color: "#000",
  },

  destructive: {
    color: "#fff",
  },
});

const sizes = StyleSheet.create({
  xs: {
    height: 32,
    paddingHorizontal: 12,
  },

  sm: {
    height: 40,
    paddingHorizontal: 16,
  },

  default: {
    height: 48,
    paddingHorizontal: 20,
  },

  lg: {
    height: 56,
    paddingHorizontal: 24,
  },
});

cssInterop(Button, {
  className: {
    target: "style",
  },
});
