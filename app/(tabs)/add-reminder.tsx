import { useState } from "react";
import {
   View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { scheduleReminder } from "../../services/NotificationService";
import { generateQuote } from "../../services/AIQuoteService";
import { saveReminder } from "../../services/ReminderService";
import { router } from "expo-router";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function AddReminderScreen() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [time, setTime] = useState("");
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [selectedTime, setSelectedTime] =
  useState(new Date());
 

  const handleSave = async () => {
    if (!title || !category || !time) {
      Alert.alert(
        "Error",
        "Please fill all fields."
      );
      return;
    }
    const quote = await generateQuote(
  title,
  category
);
await scheduleReminder(
  title,
  quote,
  selectedTime.getHours(),
  selectedTime.getMinutes()
);

    const reminder = {
  id: Date.now().toString(),
  title,
  category,
  time,
  streak: 0,
  quote,
  completedToday: false,
  lastCompletedDate: "",
};
    await saveReminder(reminder);

    Alert.alert(
      "Success ❤️",
      "Reminder saved successfully!",
      [
        {
          text: "OK",
          onPress: () => router.back(),
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Create Reminder ❤️
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Reminder Name"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={styles.input}
        placeholder="Category"
        value={category}
        onChangeText={setCategory}
      />

      <TouchableOpacity
        style={styles.input}
        onPress={() => setShowTimePicker(true)}
      >
        <Text
          style={{
            fontSize: 16,
            color: time ? "black" : "gray",
          }}
        >
          {time || "Select Reminder Time"}
        </Text>
      </TouchableOpacity>

      {showTimePicker && (
        <DateTimePicker
          value={selectedTime}
          mode="time"
          is24Hour={false}
          display="default"
          onChange={(event, date) => {
            setShowTimePicker(false);

            if (date) {
              setSelectedTime(date);

              const formatted = date.toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              });

              setTime(formatted);
            }
          }}
        />
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSave}
      >
        <Text style={styles.buttonText}>
          Save Reminder
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF5F7",
    padding: 20,
    paddingTop: 80,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF4D8D",
    marginBottom: 30,
  },

  input: {
    backgroundColor: "white",
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#FF4D8D",
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    marginTop: 20,
  },

  buttonText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});