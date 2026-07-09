const User = require("../models/User");
const Product = require("../models/Product");
const Service = require("../models/Service");
const Booking = require("../models/Booking");

const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found" });
    const activeListings = await Product.find({ seller: user._id, isActive: true });
    const activeServices = await Service.find({ provider: user._id, isActive: true });
    res.json({ success: true, user, activeListings, activeServices });
  } catch (err) {
    next(err);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    const updates = (({ fullName, bio, phone, location, skills }) => ({
      fullName, bio, phone, location, skills
    }))(req.body);
    const user = await User.findByIdAndUpdate(req.user._id, updates, {
      new: true,
      runValidators: true
    });
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

const updateProfilePicture = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: "No image uploaded" });
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { profilePicture: req.file.path },
      { new: true }
    );
    res.json({ success: true, user });
  } catch (err) {
    next(err);
  }
};

const getDashboard = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const [listings, services, bookingsAsClient, bookingsAsProvider] = await Promise.all([
      Product.find({ seller: userId }),
      Service.find({ provider: userId }),
      Booking.find({ client: userId }).populate("service provider"),
      Booking.find({ provider: userId }).populate("service client")
    ]);
    const earnings = bookingsAsProvider
      .filter((b) => b.status === "completed")
      .reduce((sum, b) => sum + b.price, 0);
    res.json({
      success: true,
      listings,
      services,
      bookingsAsClient,
      bookingsAsProvider,
      earnings
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getUserProfile, updateProfile, updateProfilePicture, getDashboard };
