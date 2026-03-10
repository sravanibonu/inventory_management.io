const express = require("express");
const router = express.Router();

const {
    createProduct,
    getProducts,
    updateProduct,
    deleteProduct
} = require("../controllers/productController");

const asyncHandler = require("../utils/asyncHandler");

router.post("/", asyncHandler(createProduct));
router.get("/", asyncHandler(getProducts));
router.put("/:id", asyncHandler(updateProduct));
router.delete("/:id", asyncHandler(deleteProduct));

module.exports = router;