const express = require("express");
const {
  createService,
  getServices,
  getServiceById,
  updateService,
  deleteService
} = require("../controllers/serviceController");
const { protect } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

const router = express.Router();

router.get("/", getServices);
router.get("/:id", getServiceById);
router.post("/", protect, upload.array("portfolioImages", 6), createService);
router.put("/:id", protect, upload.array("portfolioImages", 6), updateService);
router.delete("/:id", protect, deleteService);

module.exports = router;
