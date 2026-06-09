import { useEffect, useState } from "react";
import { API } from "../services/api";
import {
  Card,
  CardContent,
  Typography,
  Grid,
} from "@mui/material";

function Dashboard() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const res = await API.get("/notifications");
    setNotifications(res.data.notifications);
  };

  const placement = notifications.filter(
    (n) => n.type === "Placement"
  ).length;

  const result = notifications.filter(
    (n) => n.type === "Result"
  ).length;

  const event = notifications.filter(
    (n) => n.type === "Event"
  ).length;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Dashboard</h1>

      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Total
              </Typography>
              <Typography variant="h4">
                {notifications.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Placement
              </Typography>
              <Typography variant="h4">
                {placement}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Result
              </Typography>
              <Typography variant="h4">
                {result}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={3}>
          <Card>
            <CardContent>
              <Typography variant="h6">
                Event
              </Typography>
              <Typography variant="h4">
                {event}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </div>
  );
}

export default Dashboard;