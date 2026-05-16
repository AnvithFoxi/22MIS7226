import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../utils/api";
import NotificationCard from "../components/NotificationCard";

const PRIORITY = { Placement: 3, Result: 2, Event: 1 };

export default function PriorityNotifications() {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchNotifications().then((list) => {
      const sorted = list
        .map(n => ({ ...n, priority: PRIORITY[n.Type] || 0 }))
        .sort((a, b) => b.priority - a.priority || new Date(b.Timestamp) - new Date(a.Timestamp))
        .slice(0, 5);

      setData(sorted);
    });
  }, []);

  return (
    <div>
      <h2>Priority Notifications</h2>
      {data.map(n => <NotificationCard key={n.ID} data={n} />)}
    </div>
  );
}