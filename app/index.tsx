import { Link } from "expo-router";
import { Pressable, Text, View } from "react-native";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ marginBottom: 20 }}>
        Edit app/index.tsx to edit this screen.
      </Text>

      {/* Button to navigate to Transactions page */}
      <Link href="/transactions" asChild>
        <Pressable
          style={{
            backgroundColor: "#4C3FF1",
            paddingVertical: 12,
            paddingHorizontal: 20,
            borderRadius: 10,
          }}
        >
          <Text style={{ color: "white", fontSize: 16 }}>Go to Transactions</Text>
        </Pressable>
      </Link>
    </View>
  );
}
