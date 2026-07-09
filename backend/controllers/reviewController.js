const Review = require("../models/Review");
const User = require("../models/User");
const Notification = require("../models/Notification");

const recalculateRating = async (userId) => {
  const reviews = await Review.find({ targetUser: userId });
  const count = reviews.length;
  const average = count ? reviews.reduce((s, r) => s + r.rating, 0) / count : 0;
  await User.findByIdAndUpdate(userId, { ratingAverage: average.toFixed(2), ratingCount: count });
};

const createReview = async (req, res, next) => {
  try {
    const { targetUserId, bookingId, rating, comment } = req.body;
    const review = await Review.create({
      reviewer: req.user._id,
      targetUser: targetUserId,
      booking: bookingId,
      rating,
      comment
    });
    await recalculateRating(targetUserId);
    await Notification.create({
      user: targetUserId,
      type: "review",
      message: "You received a new review",
      link: `/profile/${targetUserId}`
    });
    res.status(201).json({ success: true, review });
  } catch (err) {
    next(err);
  }
};

const getUserReviews = async (req, res, next) => {
  try {
    const reviews = await Review.find({ targetUser: req.params.userId })
      .populate("reviewer", "fullName profilePicture")
      .sort({ createdAt: -1 });
    res.json({ success: true, reviews });
  } catch (err) {
    next(err);
  }
};

const reportReview = async (req, res, next) => {
  try {
    const review = await Review.findByIdAndUpdate(
      req.params.id,
      { isReported: true },
      { new: true }
    );
    if (!review) return res.status(404).json({ success: false, message: "Review not found" });
    res.json({ success: true, review });
  } catch (err) {
    next(err);
  }
};

module.exports = { createReview, getUserReviews, reportReview };
