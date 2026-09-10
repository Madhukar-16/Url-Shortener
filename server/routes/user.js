const express = require("express");
const asyncHandler = require("../middleware/asyncHandler");
const { handleUserSignup, handleUserLogin } = require("../controllers/user");

const router = express.Router();

router.post("/signup", asyncHandler(handleUserSignup));
router.post("/login", asyncHandler(handleUserLogin));

module.exports = router;
