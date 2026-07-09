const express = require("express");
const { createReview, getUserReviews, reportReview } = require("../controllers/reviewController");
const { protect } = require("../middleware/auth");

const router = express.Router();

router.post("/", protect, createReview);
router.get("/user/:userId", getUserReviews);
router.put("/:id/report", protect, reportReview);

module.exports = router;
