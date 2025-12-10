import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import React from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const DailyBarChart = () => (
  <View style={styles.dailyChartContainer}>
    <View style={styles.chartHeader}>
      <Text style={styles.chartHeaderText}>On Week</Text>
      <Pressable style={styles.datePicker}>
        <Ionicons name="calendar-outline" size={16} color="#4C3FF1" />
        <Text style={styles.datePickerText}>Pick Date</Text>
      </Pressable>
    </View>

    <View style={styles.barChartArea}>
      <View style={styles.yAxis} />
      <View style={styles.barsContainer}>
        {[80, 200, 140, 100, 180, 60, 150].map((h, i) => (
          <View key={i} style={[styles.bar, { height: h }]} />
        ))}
      </View>
    </View>
    <View style={styles.xAxisLabels}>
      {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((label, i) => (
        <Text key={i} style={styles.xLabel}>
          {label}
        </Text>
      ))}
    </View>
  </View>
);

const AreaChartPlaceholder = () => (
  <View style={styles.areaChartWrapper}>
    <View style={styles.toggleButtons}>
      <View style={[styles.toggleButton, styles.activeButton]}>
        <Text style={styles.activeText}>Month</Text>
      </View>
      <View style={[styles.toggleButton, styles.inactiveButton]}>
        <Text style={styles.inactiveText}>Year</Text>
      </View>
    </View>

    <View style={styles.areaChartArea}>
      <View style={styles.dashedLine} />
      <View style={styles.curvedArea} />
    </View>

    <View style={styles.xAxisLabels}>
      {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"].map((label, i) => (
        <Text key={i} style={styles.xLabel}>
          {label}
        </Text>
      ))}
    </View>
  </View>
);

const BottomNav = () => {
  return (
    <View style={styles.navBar}>
      <Link href="/" asChild>
        <Pressable>
          <Ionicons name="home-outline" size={28} color="#777" />
        </Pressable>
      </Link>
      <Link href="/transactions" asChild>
        <Pressable>
          <Ionicons name="sync-circle-outline" size={28} color="#777" />
        </Pressable>
      </Link>
      <Ionicons name="stats-chart" size={28} color="#4C3FF1" />
      <Ionicons name="person-outline" size={28} color="#777" />
    </View>
  );
};

const Insights = () => {
  return (
    <View style={styles.screen}>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Insights</Text>

        <View style={styles.insightsHeader}>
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

          <View style={{ marginTop: 15, marginBottom: 5 }}>
            <Text style={styles.balanceLabel}>Balance</Text>
            <Text style={styles.balanceAmount}>$196.00</Text>
          </View>

          <View style={styles.toggleButtons}>
            <View style={[styles.toggleButton, styles.activeButton]}>
              <Text style={styles.activeText}>Income</Text>
            </View>
            <View style={[styles.toggleButton, styles.inactiveButton]}>
              <Text style={styles.inactiveText}>Spend</Text>
            </View>
          </View>
        </View>

        <DailyBarChart />
        <AreaChartPlaceholder />

        <View style={{ height: 90 }} />
      </ScrollView>

      <BottomNav />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F5F5F5" },
  container: { flex: 1, paddingHorizontal: 16 },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginTop: 10,
    marginBottom: 10,
    color: "#333",
  },

  insightsHeader: {
    backgroundColor: "#FFF",
    padding: 20,
    borderRadius: 20,
    marginBottom: 10,
  },
  header: { flexDirection: "row", alignItems: "center" },
  headerName: { fontSize: 18, fontWeight: "600", marginLeft: 10 },
  headerIcons: { flexDirection: "row", marginLeft: "auto" },
  balanceLabel: { color: "#888", fontSize: 14 },
  balanceAmount: {
    color: "#000",
    fontSize: 32,
    fontWeight: "700",
    marginTop: 6,
  },

  toggleButtons: {
    flexDirection: "row",
    alignSelf: "center",
    backgroundColor: "#DAD7FF",
    borderRadius: 20,
    overflow: "hidden",
    marginTop: 20,
    marginBottom: 10,
  },
  toggleButton: { paddingVertical: 6, paddingHorizontal: 25 },
  activeButton: { backgroundColor: "#4C3FF1" },
  inactiveButton: { backgroundColor: "#DAD7FF" },
  activeText: { color: "#FFF", fontWeight: "600" },
  inactiveText: { color: "#4C3FF1", fontWeight: "600" },

  dailyChartContainer: {
    backgroundColor: "#E0E0FF",
    borderRadius: 15,
    padding: 15,
    marginTop: 20,
  },
  chartHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5,
  },
  chartHeaderText: { fontSize: 16, fontWeight: "600", color: "#4C3FF1" },
  datePicker: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  datePickerText: { color: "#4C3FF1", fontSize: 12, marginLeft: 4 },
  barChartArea: {
    flexDirection: "row",
    height: 180,
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingBottom: 10,
  },
  yAxis: { width: 40 },
  barsContainer: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "flex-end",
  },
  bar: { width: 14, backgroundColor: "#4C3FF1", borderRadius: 4 },

  areaChartWrapper: { marginTop: 30, paddingVertical: 15 },
  areaChartArea: { height: 150, marginTop: 10, position: "relative" },
  dashedLine: {
    position: "absolute",
    top: 10,
    left: 0,
    right: 0,
    height: 1,
    borderStyle: "dashed",
    borderColor: "#AAA",
    borderWidth: 1,
  },
  curvedArea: {
    position: "absolute",
    top: 30,
    left: 10,
    right: 10,
    height: 100,
    backgroundColor: "rgba(76, 63, 241, 0.15)",
    borderWidth: 2,
    borderColor: "#4C3FF1",
    borderRadius: 50,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },

  xAxisLabels: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingHorizontal: 20,
  },
  xLabel: { fontSize: 10, color: "#888", fontWeight: "600", marginTop: 5 },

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

export default Insights;
