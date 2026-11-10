import { Card, PageTitle, StateMessage } from "@/components/app/Screen";
import { TransactionRow } from "@/components/app/TransactionRow";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { useTransactions } from "@/hooks/useTransactions";
import { colors } from "@/theme/colors";
import {
  TRANSACTION_CATEGORIES,
  TransactionCategory,
  TransactionType,
} from "@/types/transaction";
import { useRouter } from "expo-router";
import { useState } from "react";
import { FlatList, Pressable, SafeAreaView, Text, View } from "react-native";

export default function TransactionsScreen() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [type, setType] = useState<TransactionType | undefined>();
  const [category, setCategory] = useState<TransactionCategory | undefined>();
  const [page, setPage] = useState(1);
  const query = useTransactions({
    search: search || undefined,
    type,
    page,
    perPage: 20,
    category,
  });
  const chipStyle = (selected: boolean) => ({
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 99,
    backgroundColor: selected ? colors.brand.primary : "white",
    borderWidth: 1,
    borderColor: selected ? colors.brand.primary : colors.border,
  });

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.background.primary }}
    >
      <FlatList
        data={query.data}
        keyExtractor={(item) => item._id}
        contentContainerStyle={{ padding: 20, paddingBottom: 24, gap: 14 }}
        ListHeaderComponent={
          <View style={{ gap: 14 }}>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <PageTitle>Transactions</PageTitle>
              <Button
                title="＋ Add"
                size="sm"
                onPress={() => router.push("/(app)/transaction/new")}
              />
            </View>
            <Input
              value={search}
              onChangeText={(value) => {
                setSearch(value);
                setPage(1);
              }}
              placeholder="Search transactions…"
            />
            <View style={{ flexDirection: "row", gap: 8 }}>
              {([undefined, "expense", "income"] as const).map((value) => (
                <Pressable
                  key={value ?? "all"}
                  style={chipStyle(type === value)}
                  onPress={() => {
                    setType(value);
                    setPage(1);
                  }}
                >
                  <Text style={{ color: colors.text.primary }}>
                    {value ? value[0].toUpperCase() + value.slice(1) : "All"}
                  </Text>
                </Pressable>
              ))}
            </View>
            <FlatList
              horizontal
              showsHorizontalScrollIndicator={false}
              data={[undefined, ...TRANSACTION_CATEGORIES]}
              keyExtractor={(value) => value ?? "all-categories"}
              contentContainerStyle={{ gap: 8 }}
              renderItem={({ item }) => (
                <Pressable
                  style={chipStyle(category === item)}
                  onPress={() => {
                    setCategory(item);
                    setPage(1);
                  }}
                >
                  <Text style={{ color: colors.text.primary }}>
                    {item ?? "All categories"}
                  </Text>
                </Pressable>
              )}
            />
            <Text style={{ color: colors.text.secondary, fontWeight: "700" }}>
              Your activity
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <Card style={{ paddingHorizontal: 14, paddingVertical: 0 }}>
            <TransactionRow
              item={item}
              onPress={() => router.push(`/(app)/transaction/${item._id}`)}
            />
          </Card>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 0 }} />}
        ListEmptyComponent={
          query.isPending ? (
            <Card>
              <Text style={{ color: colors.text.secondary }}>
                Loading transactions…
              </Text>
            </Card>
          ) : query.isError ? (
            <StateMessage
              title="Couldn't load transactions"
              message="Check your connection and try again."
              retry={() => query.refetch()}
            />
          ) : (
            <Card>
              <Text style={{ color: colors.text.secondary }}>
                No matching transactions.
              </Text>
            </Card>
          )
        }
        ListFooterComponent={
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
              gap: 14,
              padding: 14,
            }}
          >
            <Pressable
              disabled={page === 1}
              onPress={() => setPage((p) => Math.max(1, p - 1))}
            >
              <Text
                style={{
                  color: page === 1 ? colors.text.muted : colors.brand.purple,
                }}
              >
                Previous
              </Text>
            </Pressable>
            <Text style={{ color: colors.text.secondary }}>Page {page}</Text>
            <Pressable
              disabled={(query.data?.length ?? 0) < 20}
              onPress={() => setPage((p) => p + 1)}
            >
              <Text
                style={{
                  color:
                    (query.data?.length ?? 0) < 20
                      ? colors.text.muted
                      : colors.brand.purple,
                }}
              >
                Next
              </Text>
            </Pressable>
          </View>
        }
      />
    </SafeAreaView>
  );
}
