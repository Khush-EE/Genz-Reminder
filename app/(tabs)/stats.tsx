import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useState, useCallback } from "react";
import { useFocusEffect } from "expo-router";
import { getReminders } from "../../services/ReminderService";

export default function StatsScreen() {
  const [reminders, setReminders] = useState<any[]>([]);

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  const loadStats = async () => {
    const data = await getReminders();
    setReminders(data);
  };

  const totalReminders =
    reminders.length;

  const longestStreak =
    reminders.length > 0
      ? Math.max(
          ...reminders.map(
            (r) => r.streak || 0
          )
        )
      : 0;

  const completedToday =
    reminders.filter(
      (r) =>
        r.lastCompletedDate ===
        new Date().toDateString()
    ).length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>
        📊 Your Progress
      </Text>

      <View style={styles.card}>
        <Text style={styles.number}>
          {totalReminders}
        </Text>

        <Text style={styles.label}>
          Active Reminders
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>
          🔥 {longestStreak}
        </Text>

        <Text style={styles.label}>
          Longest Streak
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.number}>
          ✅ {completedToday}
        </Text>

        <Text style={styles.label}>
          Completed Today
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F7",
    padding: 20,
    paddingTop: 80,
  },

  heading: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 30,
  },

  card: {
    backgroundColor: "white",
    padding: 30,
    borderRadius: 25,
    marginBottom: 20,
    alignItems: "center",
    elevation: 5,
  },

  number: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FF4D8D",
  },

  label: {
    fontSize: 18,
    marginTop: 10,
    color: "#666",
  },
});