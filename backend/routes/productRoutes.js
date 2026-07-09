const express = require("express");
const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} = require("../controllers/productController");
const { protect } = require("../middleware/auth");
const { upload } = require("../config/cloudinary");

const router = express.Router();

router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", protect, upload.array("images", 6), createProduct);
router.put("/:id", protect, upload.array("images", 6), updateProduct);
router.delete("/:id", protect, deleteProduct);

module.exports = router;
