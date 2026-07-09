const Service = require("../models/Service");

const createService = async (req, res, next) => {
  try {
    const portfolioImages = req.files ? req.files.map((f) => f.path) : [];
    const service = await Service.create({
      ...req.body,
      provider: req.user._id,
      portfolioImages
    });
    res.status(201).json({ success: true, service });
  } catch (err) {
    next(err);
  }
};

const getServices = async (req, res, next) => {
  try {
    const { keyword, category, minPrice, maxPrice, page = 1, limit = 12 } = req.query;
    const query = { isActive: true, status: "approved" };
    if (keyword) query.$text = { $search: keyword };
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    const total = await Service.countDocuments(query);
    const services = await Service.find(query)
      .populate("provider", "fullName profilePicture ratingAverage")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({
      success: true,
      services,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    next(err);
  }
};

const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate("provider", "fullName profilePicture ratingAverage location");
    if (!service) return res.status(404).json({ success: false, message: "Service not found" });
    res.json({ success: true, service });
  } catch (err) {
    next(err);
  }
};

const updateService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ success: false, message: "Service not found" });
    if (service.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }
    Object.assign(service, req.body);
    if (req.files && req.files.length) {
      service.portfolioImages = req.files.map((f) => f.path);
    }
    await service.save();
    res.json({ success: true, service });
  } catch (err) {
    next(err);
  }
};

const deleteService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) return res.status(404).json({ success: false, message: "Service not found" });
    if (service.provider.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }
    await service.deleteOne();
    res.json({ success: true, message: "Service deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { createService, getServices, getServiceById, updateService, deleteService };
