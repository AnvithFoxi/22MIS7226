import { Card, CardContent, Typography } from "@mui/material";

export default function NotificationCard({ data, viewed, onClick }) {
  return (
    <Card
      onClick={onClick}
      style={{
        margin: 10,
        background: viewed ? "#eee" : "#fff",
        cursor: "pointer"
      }}
    >
      <CardContent>
        <Typography variant="h6">{data.Type}</Typography>
        <Typography>{data.Message}</Typography>
        <Typography variant="caption">{data.Timestamp}</Typography>
      </CardContent>
    </Card>
  );
}