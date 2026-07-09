const User = require("../models/User");
const Product = require("../models/Product");
const Service = require("../models/Service");
const Booking = require("../models/Booking");
const Review = require("../models/Review");

const getStats = async (req, res, next) => {
  try {
    const [users, products, services, bookings, reportedReviews] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Service.countDocuments(),
      Booking.countDocuments(),
      Review.countDocuments({ isReported: true })
    ]);
    res.json({ success: true, stats: { users, products, services, bookings, reportedReviews } });
  } catch (err) {
    next(err);
  }
};

const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("-password");
    res.json({ success: true, users });
  } catch (err) {
    next(err);
  }
};

const suspendUser = async (req, res, next) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isSuspended: req.body.isSuspended },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

const moderateListing = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const { status } = req.body;
    const Model = type === "product" ? Product : Service;
    const listing = await Model.findByIdAndUpdate(id, { status }, { new: true });
    res.json({ success: true, listing });
  } catch (err) {
    next(err);
  }
};

const removeListing = async (req, res, next) => {
  try {
    const { type, id } = req.params;
    const Model = type === "product" ? Product : Service;
    await Model.findByIdAndDelete(id);
    res.json({ success: true, message: "Listing removed" });
  } catch (err) {
    next(err);
  }
};

const getReportedReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ isReported: true })
      .populate("reviewer targetUser", "fullName email");
    res.json({ success: true, reviews });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getStats,
  getUsers,
  suspendUser,
  moderateListing,
  removeListing,
  getReportedReviews
};
