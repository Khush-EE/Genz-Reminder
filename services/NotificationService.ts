import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function requestNotificationPermission() {
  const { status } =
    await Notifications.requestPermissionsAsync();

  return status === "granted";
}

export async function scheduleReminder(
  title: string,
  quote: string,
  hour: number,
  minute: number
) {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: `⏰ ${title}`,
      body: quote,
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    },
  });
}

export async function sendTestNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "🎉 Test Notification",
      body: "Notifications are working!",
    },
    trigger: null,
  });
}