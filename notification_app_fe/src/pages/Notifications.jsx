import { useEffect, useState } from "react";
import { API } from "../services/api";
import NotificationCard from "../components/NotificationCard";

function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetchNotifications("", 1);
  }, []);

  const fetchNotifications = async (
    type = "",
    currentPage = page
  ) => {
    try {
      let url = `/notifications?page=${currentPage}&limit=5`;

      if (type) {
        url += `&notification_type=${type}`;
      }

      const res = await API.get(url);

      setNotifications(res.data.notifications);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Notifications</h1>

      <select
        onChange={(e) =>
          fetchNotifications(e.target.value, 1)
        }
        style={{
          padding: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="">All</option>
        <option value="Placement">Placement</option>
        <option value="Result">Result</option>
        <option value="Event">Event</option>
      </select>

      {notifications.map((item) => (
        <NotificationCard
          key={item._id}
          notification={item}
        />
      ))}

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          onClick={() => {
            if (page > 1) {
              const newPage = page - 1;
              setPage(newPage);
              fetchNotifications("", newPage);
            }
          }}
        >
          Previous
        </button>

        <button
          onClick={() => {
            const newPage = page + 1;
            setPage(newPage);
            fetchNotifications("", newPage);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Notifications;