import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from "react-native";
import { router, useFocusEffect } from "expo-router";
import { useState, useCallback } from "react";
import { getReminders, updateReminder } from "../../services/ReminderService";

export default function HomeScreen() {
  const [reminders, setReminders] = useState<any[]>([]);

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 12) return "Good Morning ☀️";
    if (hour < 17) return "Good Afternoon 🌸";
    if (hour < 21) return "Good Evening 🌇";

    return "Good Night 🌙";
  };

  const loadReminders = async () => {
    const data = await getReminders();
    setReminders(data);
  };

  const completeReminder = async (
  item: any
) => {
  const today =
    new Date().toDateString();

  if (
    item.lastCompletedDate ===
    today
  ) {
    return;
  }

  const updated = {
    ...item,
    streak: item.streak + 1,
    completedToday: true,
    lastCompletedDate: today,
  };

  await updateReminder(updated);

Alert.alert(
  "🎉 Great Job!",
  `You're on a ${updated.streak} day streak! Keep going ❤️`
);

loadReminders();
};

  useFocusEffect(
    useCallback(() => {
      loadReminders();
    }, [])
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{
        paddingBottom: 100,
      }}
    >
      <View style={styles.headerCard}>
        <Text style={styles.greeting}>
          {getGreeting()}❤️
        </Text>

        <Text style={styles.headerQuote}>
          Build small habits today that your future self
          will thank you for ✨
        </Text>
      </View>

      <Text style={styles.heading}>
        Today's Reminders
      </Text>

      {reminders.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyEmoji}>
            💕
          </Text>

          <Text style={styles.emptyTitle}>
            No reminders yet
          </Text>

          <Text style={styles.emptyText}>
            Tap below and create your first habit.
          </Text>
        </View>
      ) : (
        reminders.map((item) => (
          <View
            key={item.id}
            style={styles.reminderWrapper}
          >
            <View style={styles.card}>
              <Text style={styles.cardTitle}>
                {item.title}
              </Text>

              {item.quote && (
                <Text style={styles.quoteText}>
                  {item.quote}
                </Text>
              )}

              <Text style={styles.cardText}>
                📂 {item.category}
              </Text>

              <Text style={styles.cardText}>
                ⏰ {item.time}
              </Text>

              <View style={styles.streakBadge}>
                <Text style={styles.streakText}>
                  🔥 {item.streak} Day Streak
                </Text>
              </View>
            </View>
            <TouchableOpacity
  style={[
    styles.completeButton,
    item.lastCompletedDate ===
      new Date().toDateString() && {
      backgroundColor: "#D9D9D9",
    },
  ]}
  disabled={
    item.lastCompletedDate ===
    new Date().toDateString()
  }
  onPress={() =>
    completeReminder(item)
  }
>
              <Text style={styles.completeText}>
  {item.lastCompletedDate ===
  new Date().toDateString()
    ? "✅ Completed"
    : "✓ Completed Today"}
</Text>
            </TouchableOpacity>
          </View>
        ))
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push("/add-reminder")
        }
      >
        <Text style={styles.buttonText}>
          ＋ Add Reminder
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F7",
    padding: 20,
    paddingTop: 70,
  },

  headerCard: {
    backgroundColor: "#FF4D8D",
    padding: 25,
    borderRadius: 30,
    marginBottom: 30,
    elevation: 8,
  },

  greeting: {
    color: "white",
    fontSize: 28,
    fontWeight: "bold",
  },

  headerQuote: {
    color: "white",
    fontSize: 16,
    marginTop: 12,
    opacity: 0.9,
    lineHeight: 24,
  },

  heading: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 20,
  },

  emptyCard: {
    backgroundColor: "white",
    borderRadius: 30,
    padding: 40,
    alignItems: "center",
    elevation: 5,
  },

  emptyEmoji: {
    fontSize: 50,
    marginBottom: 15,
  },

  emptyTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },

  emptyText: {
    marginTop: 10,
    color: "gray",
    textAlign: "center",
    fontSize: 16,
    lineHeight: 24,
  },

  card: {
    backgroundColor: "white",
    padding: 22,
    borderRadius: 25,
    marginBottom: 18,
    elevation: 5,
  },

  reminderWrapper: {
    marginBottom: 20,
  },

  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
  },

  quoteText: {
    fontSize: 15,
    color: "#666",
    marginBottom: 12,
    fontStyle: "italic",
    lineHeight: 22,
  },

  cardText: {
    fontSize: 16,
    marginBottom: 6,
  },

  streakBadge: {
    marginTop: 15,
    backgroundColor: "#FFE5EF",
    alignSelf: "flex-start",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },

  streakText: {
    color: "#FF4D8D",
    fontWeight: "bold",
  },

  completeButton: {
    backgroundColor: "#FFE5EF",
    padding: 14,
    borderRadius: 20,
    marginTop: 20,
    alignItems: "center",
  },

  completeText: {
    color: "#FF4D8D",
    fontSize: 16,
    fontWeight: "bold",
  },

  button: {
    backgroundColor: "#FF4D8D",
    padding: 20,
    borderRadius: 30,
    alignItems: "center",
    marginTop: 30,
    elevation: 8,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});