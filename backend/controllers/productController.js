const Product = require("../models/Product");

const createProduct = async (req, res, next) => {
  try {
    const images = req.files ? req.files.map((f) => f.path) : [];
    const product = await Product.create({
      ...req.body,
      seller: req.user._id,
      images
    });
    res.status(201).json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

const getProducts = async (req, res, next) => {
  try {
    const { keyword, category, minPrice, maxPrice, page = 1, limit = 12, sort } = req.query;
    const query = { isActive: true, status: "approved" };
    if (keyword) query.$text = { $search: keyword };
    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    const sortOption = sort === "latest" ? { createdAt: -1 } : { createdAt: -1 };
    const total = await Product.countDocuments(query);
    const products = await Product.find(query)
      .populate("seller", "fullName profilePicture ratingAverage")
      .sort(sortOption)
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({
      success: true,
      products,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    next(err);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { $inc: { views: 1 } },
      { new: true }
    ).populate("seller", "fullName profilePicture ratingAverage location");
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    if (product.seller.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }
    Object.assign(product, req.body);
    if (req.files && req.files.length) {
      product.images = req.files.map((f) => f.path);
    }
    await product.save();
    res.json({ success: true, product });
  } catch (err) {
    next(err);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ success: false, message: "Product not found" });
    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized" });
    }
    await product.deleteOne();
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    next(err);
  }
};

module.exports = { createProduct, getProducts, getProductById, updateProduct, deleteProduct };
