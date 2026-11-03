import { Pressable, Text, View } from "react-native";
import { Transaction } from "@/types/transaction";
import { formatMoney } from "@/utils/currency";
import { formatTransactionDate } from "@/utils/date";
import { colors } from "@/theme/colors";

export function TransactionRow({ item, onPress }: { item: Transaction; onPress: () => void }) {
  const income = item.type === "income";
  return (
    <Pressable onPress={onPress} style={{ flexDirection: "row", alignItems: "center", paddingVertical: 13, borderBottomWidth: 1, borderBottomColor: colors.border, gap: 12 }}>
      <View style={{ width: 40, height: 40, borderRadius: 14, alignItems: "center", justifyContent: "center", backgroundColor: income ? "#E7F8EF" : "#FFF3D3" }}>
        <Text style={{ color: income ? colors.status.success : "#C28400", fontSize: 16, fontWeight: "700" }}>{income ? "+" : "−"}</Text>
      </View>
      <View style={{ flex: 1, gap: 3 }}><Text numberOfLines={1} style={{ color: colors.text.primary, fontWeight: "700" }}>{item.title}</Text><Text style={{ color: colors.text.secondary, fontSize: 12 }}>{item.category} · {formatTransactionDate(item.date)}</Text></View>
      <Text style={{ fontWeight: "700", color: income ? colors.status.success : colors.text.primary }}>{income ? "+" : "−"}{formatMoney(item.amount)}</Text>
    </Pressable>
  );
}
