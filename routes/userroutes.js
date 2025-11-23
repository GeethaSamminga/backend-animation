// routes/userRoutes.js
const express = require("express");
const router = express.Router();
const {
  registerUser,
  loginUser,
  getUserById,
  updateUser,
  deleteUser,
  getAllUsers,
  Userlogout,
  verifyOtp,
  forgetPassword,
  resetPassword,
} = require("../controllers/usercontrollers");
const auth = require("../middlewares/auth");
const Admin = require("../middlewares/admin");
const user = require("../middlewares/user");


router.post("/register", registerUser);

router.post("/verify-otp", verifyOtp);

router.post("/login", loginUser);

router.get("/logout", auth, Userlogout);

router.get("/", getAllUsers);

router.delete("/:id", deleteUser);

router.get("/:id", auth, user, getUserById);

router.put("/:id", auth, user, updateUser);

router.post("/forget-password", forgetPassword);
router.post("/reset-password/:resetToken", resetPassword);
module.exports = router;
