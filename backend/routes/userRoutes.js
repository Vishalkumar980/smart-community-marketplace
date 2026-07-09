const express = require("express");
const {
  getUserProfile,
  updateProfile,
  updateProfilePicture,
  getDashboard
} = require("../controllers/userController");
const { protect } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

const router = express.Router();

router.get("/dashboard", protect, getDashboard);
router.put("/profile", protect, updateProfile);
router.put("/profile/picture", protect, upload.single("image"), updateProfilePicture);
router.get("/:id", getUserProfile);

module.exports = router;
