import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

interface TransactionItemProps {
  title: string;
  date: string;
  amount: number;
}

const TransactionItem: React.FC<TransactionItemProps> = ({
  title,
  date,
  amount,
}) => {
  const isPositive = amount > 0;

  return (
    <View style={styles.transactionCard}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: isPositive ? "#D6F5D6" : "#FAD6D6" },
        ]}
      >
        <Ionicons
          name={isPositive ? "arrow-down" : "arrow-up"}
          size={22}
          color={isPositive ? "#2ECC71" : "#E74C3C"}
        />
      </View>

      <View style={{ flex: 1 }}>
        <Text style={styles.transactionTitle}>{title}</Text>
        <Text style={styles.transactionDate}>{date}</Text>
      </View>

      <Text
        style={[
          styles.transactionAmount,
          { color: isPositive ? "#2ECC71" : "#E74C3C" },
        ]}
      >
        {isPositive
          ? `+ ${amount.toFixed(2)}`
          : `- ${Math.abs(amount).toFixed(2)}`}
      </Text>
    </View>
  );
};

const BottomNav = () => {
  return (
    <View style={styles.navBar}>
      <Ionicons name="home-outline" size={28} color="#4C3FF1" />

      <Link href="/transactions" asChild>
        <Pressable>
          <Ionicons name="sync-circle-outline" size={28} color="#777" />
        </Pressable>
      </Link>

      <Link href="/insights" asChild>
        <Pressable>
          <Ionicons name="stats-chart-outline" size={28} color="#777" />
        </Pressable>
      </Link>

      <Ionicons name="person-outline" size={28} color="#777" />
    </View>
  );
};

export default function HomePage() {
  return (
    <View style={styles.screen}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Ionicons name="person-circle-outline" size={34} color="#000" />
          <Text style={styles.headerName}>Prince Pande</Text>

          <View style={styles.headerIcons}>
            <Ionicons name="notifications-outline" size={28} color="#555" />
            <Ionicons
              name="headset-outline"
              size={28}
              color="#555"
              style={{ marginLeft: 18 }}
            />
          </View>
        </View>

        <View style={styles.balanceCard}>
          <Text style={styles.balanceLabel}>Balance</Text>
          <Text style={styles.balanceAmount}>$196.00</Text>
        </View>

        <View
          style={{
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderRadius: 10,
            flexWrap: "nowrap",
          }}
        >
          <Text
            style={{
              fontSize: 20,
              fontWeight: "bold",
              alignItems: "flex-start",
            }}
          >
            Latest Activity
          </Text>
          <Link href="/transactions" asChild>
            <Pressable style={{ alignItems: "flex-end" }}>
              <Text style={{ color: "#4C3FF1", fontSize: 16 }}>View all</Text>
            </Pressable>
          </Link>
        </View>

        <TransactionItem
          title="Tuition"
          date="25 November 2025"
          amount={-1403}
        />
        <TransactionItem
          title="Company Pay"
          date="25 November 2025"
          amount={1599}
        />

        <View style={{ height: 90 }} />
      </ScrollView>

      <BottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 20,
  },
  headerName: {
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 10,
  },
  headerIcons: {
    flexDirection: "row",
    marginLeft: "auto",
  },

  balanceCard: {
    backgroundColor: "#4C3FF1",
    borderRadius: 20,
    padding: 25,
    marginTop: 20,
  },
  balanceLabel: {
    color: "#DAD7FF",
    fontSize: 14,
  },
  balanceAmount: {
    color: "#FFF",
    fontSize: 32,
    fontWeight: "700",
    marginTop: 6,
  },

  transactionCard: {
    backgroundColor: "#FFF",
    padding: 18,
    borderRadius: 18,
    marginTop: 18,
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 45,
    height: 45,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  transactionTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  transactionDate: {
    fontSize: 12,
    color: "#888",
    marginTop: 2,
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: "600",
  },

  navBar: {
    height: 70,
    backgroundColor: "#FFF",
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 1,
    borderColor: "#EEE",
    position: "absolute",
    bottom: 0,
    width: "100%",
  },
});
