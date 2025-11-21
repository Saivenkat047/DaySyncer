// utils/createSampleHabit.js (or inline)
export function createSampleHabit() {
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const beforeYesterday = new Date(today);
  beforeYesterday.setDate(today.getDate() - 2);

  const toISO = (d) => d.toISOString().slice(0, 10);

  const startDate = toISO(beforeYesterday);
  const history = [toISO(beforeYesterday), toISO(yesterday)]; // sorted old -> new

  // id: timestamp + small random suffix
  const id = `${Date.now()}_${Math.floor(Math.random() * 10000)}`;

  return {
    id,
    title: 'Drink 4L water',
    note: 'Daily',
    color: '#7AB7FF',
    startDate,
    frequency: 30,
    history,
    streak: 2, // consistent with history (2 consecutive days)
  };
}
