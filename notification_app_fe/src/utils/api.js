export const fetchNotifications = async () => {
  try {
    const res = await fetch("http://4.224.186.213/evaluation-service/notifications");
    const data = await res.json();
    return data.notifications;
  } catch {
    return [
      { ID: "1", Type: "Placement", Message: "Amazon hiring", Timestamp: "2026-04-22 17:51:18" },
      { ID: "2", Type: "Result", Message: "Mid sem", Timestamp: "2026-04-22 17:51:30" },
      { ID: "3", Type: "Event", Message: "Farewell", Timestamp: "2026-04-22 17:51:06" }
    ];
  }
};