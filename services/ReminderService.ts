import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "GENZ_REMINDERS";

export const saveReminder = async (reminder: any) => {
  try {
    const data = await AsyncStorage.getItem(STORAGE_KEY);

    const reminders = data
      ? JSON.parse(data)
      : [];

    reminders.push(reminder);

     console.log("Saving:", reminders);

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(reminders)
    );

    console.log("Saving:", reminders);
  } catch (error) {
    console.log(error);
  }
};

export const getReminders = async () => {
  try {
    const data =
      await AsyncStorage.getItem(
        STORAGE_KEY
      );

    const reminders = data
      ? JSON.parse(data)
      : [];

    console.log("Loading:", reminders);

    return reminders;
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const updateReminder = async (
  updatedReminder: any
) => {
  const reminders =
    await getReminders();

  const updated =
    reminders.map((r: any) =>
      r.id === updatedReminder.id
        ? updatedReminder
        : r
    );

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
};

export const deleteReminder = async (
  id: string
) => {
  const reminders =
    await getReminders();

  const updated =
    reminders.filter(
      (r: any) => r.id !== id
    );

  await AsyncStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(updated)
  );
};