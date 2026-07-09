const express = require("express");
const {
  getStats,
  getUsers,
  suspendUser,
  moderateListing,
  removeListing,
  getReportedReviews
} = require("../controllers/adminController");
const { protect } = require("../middleware/auth");
const { authorize } = require("../middleware/role");

const router = express.Router();

router.use(protect, authorize("admin"));

router.get("/stats", getStats);
router.get("/users", getUsers);
router.put("/users/:id/suspend", suspendUser);
router.put("/listings/:type/:id/moderate", moderateListing);
router.delete("/listings/:type/:id", removeListing);
router.get("/reviews/reported", getReportedReviews);

module.exports = router;
