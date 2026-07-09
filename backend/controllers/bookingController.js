const Booking = require("../models/Booking");
const Service = require("../models/Service");
const Notification = require("../models/Notification");

const createBooking = async (req, res, next) => {
  try {
    const { serviceId, date, time, notes } = req.body;
    const service = await Service.findById(serviceId);
    if (!service) return res.status(404).json({ success: false, message: "Service not found" });
    const booking = await Booking.create({
      service: service._id,
      client: req.user._id,
      provider: service.provider,
      date,
      time,
      notes,
      price: service.price
    });
    await Notification.create({
      user: service.provider,
      type: "booking",
      message: `New booking request for "${service.title}"`,
      link: `/bookings/${booking._id}`
    });
    res.status(201).json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

const getMyBookings = async (req, res, next) => {
  try {
    const asClient = await Booking.find({ client: req.user._id })
      .populate("service provider", "title fullName profilePicture");
    const asProvider = await Booking.find({ provider: req.user._id })
      .populate("service client", "title fullName profilePicture");
    res.json({ success: true, asClient, asProvider });
  } catch (err) {
    next(err);
  }
};

const updateBookingStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const allowed = ["accepted", "rejected", "completed", "cancelled"];
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid status" });
    }
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: "Booking not found" });
    const isProvider = booking.provider.toString() === req.user._id.toString();
    const isClient = booking.client.toString() === req.user._id.toString();
    if (!isProvider && !isClient) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }
    booking.status = status;
    await booking.save();
    const notifyUser = isProvider ? booking.client : booking.provider;
    await Notification.create({
      user: notifyUser,
      type: "booking",
      message: `Booking status updated to "${status}"`,
      link: `/bookings/${booking._id}`
    });
    res.json({ success: true, booking });
  } catch (err) {
    next(err);
  }
};

module.exports = { createBooking, getMyBookings, updateBookingStatus };
