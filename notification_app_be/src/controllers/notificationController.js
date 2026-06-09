const Log = require("../middleware/logger");
const Notification = require("../models/Notification");

const logControllerEvent = async (level, message) => {
  try {
    await Log("backend", level, "controller", message);
  } catch (logError) {
    console.error("Controller log failed:", logError);
  }
};

const getNotifications = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const type = req.query.notification_type;
    const filter = {};

    if (type) {
      filter.type = type;
    }

    const notifications = await Notification.find(filter)
      .sort({ timestamp: -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    const total = await Notification.countDocuments(filter);
    await logControllerEvent("info", "notifications fetched");

    res.status(200).json({
      success: true,
      page,
      limit,
      total,
      notifications,
    });
  } catch (error) {
    await logControllerEvent(
      "error",
      `getNotifications failed: ${error.message}`
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getTopNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find();

    const priority = {
      Placement: 3,
      Result: 2,
      Event: 1,
    };

    notifications.sort((a, b) => {
      const p1 = priority[a.type];
      const p2 = priority[b.type];

      if (p1 !== p2) {
        return p2 - p1;
      }

      return new Date(b.timestamp) - new Date(a.timestamp);
    });

    const topNotifications = notifications.slice(0, 10);
    await logControllerEvent("info", "top notifications fetched");

    res.status(200).json({
      success: true,
      topNotifications,
    });
  } catch (error) {
    await logControllerEvent(
      "error",
      `getTopNotifications failed: ${error.message}`
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const createNotification = async (req, res) => {
  try {
    const notification = await Notification.create(req.body);
    await logControllerEvent("info", "notification created");

    res.status(201).json({
      success: true,
      notification,
    });
  } catch (error) {
    await logControllerEvent(
      "error",
      `createNotification failed: ${error.message}`
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getNotifications,
  createNotification,
  getTopNotifications,
};
