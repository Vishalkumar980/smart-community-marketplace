const mongoose = require("mongoose");

const serviceSchema = new mongoose.Schema(
  {
    provider: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true, min: 0 },
    deliveryTime: { type: String, required: true },
    availability: { type: Boolean, default: true },
    portfolioImages: [{ type: String }],
    status: { type: String, enum: ["pending", "approved", "rejected"], default: "approved" },
    isActive: { type: Boolean, default: true },
    views: { type: Number, default: 0 }
  },
  { timestamps: true }
);

serviceSchema.index({ title: "text", description: "text" });

module.exports = mongoose.model("Service", serviceSchema);
