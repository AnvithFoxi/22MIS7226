import React, { useEffect, useState } from "react";
import { fetchNotifications } from "../utils/api";
import NotificationCard from "../components/NotificationCard";
import { Select, MenuItem } from "@mui/material";

export default function AllNotifications() {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState("");
  const [viewed, setViewed] = useState({});

  useEffect(() => {
    fetchNotifications().then(setData);
  }, []);

  const filtered = filter ? data.filter(n => n.Type === filter) : data;

  return (
    <div>
      <h2>All Notifications</h2>

      <Select value={filter} onChange={(e) => setFilter(e.target.value)}>
        <MenuItem value="">All</MenuItem>
        <MenuItem value="Event">Event</MenuItem>
        <MenuItem value="Result">Result</MenuItem>
        <MenuItem value="Placement">Placement</MenuItem>
      </Select>

      {filtered.map(n => (
        <NotificationCard
          key={n.ID}
          data={n}
          viewed={viewed[n.ID]}
          onClick={() => setViewed({ ...viewed, [n.ID]: true })}
        />
      ))}
    </div>
  );
}