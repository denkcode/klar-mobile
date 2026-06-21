import Svg, {
  Defs,
  Rect,
  RadialGradient,
  Stop,
} from "react-native-svg";

export function AuthBackground() {
  return (
    <Svg
      width="100%"
      height="100%"
      pointerEvents="none"
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: -1
      }}
    >
      <Defs>
        <RadialGradient
          id="grad1"
          cx="-10%"
          cy="60%"
          r="70%"
        >
          <Stop offset="0%" stopColor="rgb(181,228,75)" stopOpacity="1" />
          <Stop offset="30%" stopColor="rgb(232,250,200)" stopOpacity="1" />
          <Stop offset="60%" stopColor="rgb(232,250,200)" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient
          id="grad2"
          cx="110%"
          cy="-10%"
          r="60%"
        >
          <Stop offset="0%" stopColor="rgb(200,238,68)" stopOpacity="1" />
          <Stop offset="25%" stopColor="rgb(240,253,228)" stopOpacity="1" />
          <Stop offset="50%" stopColor="rgb(240,253,228)" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect width="100%" height="100%" fill="white" />
      <Rect width="100%" height="100%" fill="url(#grad1)" />
      <Rect width="100%" height="100%" fill="url(#grad2)" />
    </Svg>
  );
}