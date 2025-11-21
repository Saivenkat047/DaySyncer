// src/utils/pushNotifications.js
import { PermissionsAndroid, Platform } from 'react-native';
import PushNotification from 'react-native-push-notification';

const CHANNEL_ID = 'daily-habit-reminder';
const CHANNEL_NAME = 'Habit Reminder Channel';

export async function configureNotifications() {
  // Call once on app start (App.js)
  PushNotification.configure({
    onNotification: function (notification) {
      // handle notification tap / foreground processing here
      console.log('NOTIFICATION:', notification);
    },
    // Android only - pop initial notification if the app was opened from it
    popInitialNotification: true,
    requestPermissions: Platform.OS === 'ios',
  });

  if (Platform.OS === 'android') {
    // Android 13+ needs runtime permission
    if (Platform.Version >= 33) {
      try {
        const res = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS
        );
        console.log('Notification permission:', res);
      } catch (e) {
        console.warn('Permission error', e);
      }
    }

    // create channel (idempotent)
    PushNotification.createChannel(
      {
        channelId: CHANNEL_ID,
        channelName: CHANNEL_NAME,
        channelDescription: 'Channel for daily habit reminder notifications',
        soundName: 'default',
        importance: 4,
      },
      (created) => console.log('createChannel returned', created)
    );
  }
}

/**
 * Schedule a repeating daily notification at given hour/minute.
 * @param {number} hour (0-23)
 * @param {number} minute (0-59)
 * @param {string} id unique id string for this scheduled notif (use to cancel)
 * @param {string} title
 * @param {string} message
 */
export function scheduleDailyReminder({ hour = 20, minute = 0, id = 'daily_reminder', title = 'Reminder', message = 'Did you complete your habit today?' } = {}) {

  const now = new Date();
  const next = new Date();

  next.setHours(hour);
  next.setMinutes(minute);
  next.setSeconds(0);
  next.setMilliseconds(0);

  // if time already passed today -> schedule for tomorrow
  if (next <= now) next.setDate(next.getDate() + 1);

  // schedule repeating daily
  PushNotification.localNotificationSchedule({
    // Android-only channel id
    channelId: CHANNEL_ID,
    // unique id for canceling
    title,
    message,
    date: next, // Date object for first trigger
    repeatType: 'day', // repeat daily
  });

  //   PushNotification.localNotification({
  //   // Android-only channel id
  //   channelId: CHANNEL_ID,
  //   title,
  //   message,
  // });
  
  console.log('Scheduled daily reminder at', next.toString(), 'id=', id);
}
