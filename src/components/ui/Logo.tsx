import { StyleSheet } from "react-native";
import { Text } from "react-native";
export default function Logo({ size = 50}: LogoProps) {
    return (
        <Text
  style={[styles.logo, { fontSize: size }]}
>
  Klar
</Text>
    )
}

const styles = StyleSheet.create({
    logo: {
    fontFamily: "Pacifico_400Regular",
    lineHeight: 70,
    color: "#c6f135",
  }
})

type LogoProps = {
  size?: number;
};