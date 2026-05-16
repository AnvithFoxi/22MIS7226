const axios = require("axios");

const PRIORITY = {
  Placement: 3,
  Result: 2,
  Event: 1
};

async function fetchNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications"
    );

    return response.data.notifications;

  } catch (error) {
    console.log("⚠️ API failed (401). Using fallback mock data...\n");

    // ✅ Mock data (from given question)
    return [
      {
        ID: "1",
        Type: "Placement",
        Message: "Amazon hiring",
        Timestamp: "2026-04-22 17:51:18"
      },
      {
        ID: "2",
        Type: "Result",
        Message: "Mid sem results",
        Timestamp: "2026-04-22 17:51:30"
      },
      {
        ID: "3",
        Type: "Event",
        Message: "Farewell",
        Timestamp: "2026-04-22 17:51:06"
      },
      {
        ID: "4",
        Type: "Placement",
        Message: "Microsoft hiring",
        Timestamp: "2026-04-22 17:52:00"
      },
      {
        ID: "5",
        Type: "Result",
        Message: "Project review",
        Timestamp: "2026-04-22 17:50:42"
      },
      {
        ID: "6",
        Type: "Event",
        Message: "Tech fest",
        Timestamp: "2026-04-22 17:50:06"
      },
      {
        ID: "7",
        Type: "Placement",
        Message: "Google hiring",
        Timestamp: "2026-04-22 17:53:00"
      },
      {
        ID: "8",
        Type: "Result",
        Message: "External exam",
        Timestamp: "2026-04-22 17:50:30"
      },
      {
        ID: "9",
        Type: "Event",
        Message: "Workshop",
        Timestamp: "2026-04-22 17:49:30"
      },
      {
        ID: "10",
        Type: "Placement",
        Message: "Meta hiring",
        Timestamp: "2026-04-22 17:54:00"
      },
      {
        ID: "11",
        Type: "Result",
        Message: "Internal marks",
        Timestamp: "2026-04-22 17:48:00"
      }
    ];
  }
}

function getTop10(notifications) {
  return notifications
    .filter(n => n.Type && n.Timestamp)
    .map(n => ({
      ...n,
      priority: PRIORITY[n.Type] || 0
    }))
    .sort((a, b) => {
      if (b.priority !== a.priority) {
        return b.priority - a.priority;
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    })
    .slice(0, 10);
}

async function main() {
  const notifications = await fetchNotifications();
  const top10 = getTop10(notifications);

  console.log("🔥 Top 10 Priority Notifications:\n");
  console.table(top10);
}

main();