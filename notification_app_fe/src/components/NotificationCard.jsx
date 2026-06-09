import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

function NotificationCard({ notification }) {
  return (
    <Card sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6">
          {notification.type}
        </Typography>

        <Typography>
          {notification.message}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default NotificationCard;