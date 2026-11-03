import { NativeTabs } from "expo-router/unstable-native-tabs";
import { colors } from "@/theme/colors";

export default function MainTabs() {
  return (
    <NativeTabs backgroundColor={colors.background.secondary} indicatorColor={colors.background.secondary} labelStyle={{ selected: { color: colors.brand.purple } }}>
      <NativeTabs.Trigger name="index"><NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label><NativeTabs.Trigger.Icon sf="house" md="home" /></NativeTabs.Trigger>
      <NativeTabs.Trigger name="transactions"><NativeTabs.Trigger.Label>Transactions</NativeTabs.Trigger.Label><NativeTabs.Trigger.Icon sf="arrow.left.arrow.right" md="swap_horiz" /></NativeTabs.Trigger>
      <NativeTabs.Trigger name="analytics"><NativeTabs.Trigger.Label>Analytics</NativeTabs.Trigger.Label><NativeTabs.Trigger.Icon sf="chart.bar" md="bar_chart" /></NativeTabs.Trigger>
      <NativeTabs.Trigger name="assistant"><NativeTabs.Trigger.Label>KLAR AI</NativeTabs.Trigger.Label><NativeTabs.Trigger.Icon sf="sparkles" md="auto_awesome" /></NativeTabs.Trigger>
      <NativeTabs.Trigger name="profile"><NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label><NativeTabs.Trigger.Icon sf="person.crop.circle" md="account_circle" /></NativeTabs.Trigger>
    </NativeTabs>
  );
}
