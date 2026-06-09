const express = require("express");

const router = express.Router();
const {
  getNotifications,
  createNotification,
  getTopNotifications,
} = require(
  "../controllers/notificationController"
);

router.get("/", getNotifications);

router.post("/", createNotification);
router.get("/top",getTopNotifications);
module.exports = router;