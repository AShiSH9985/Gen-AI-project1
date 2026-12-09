const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/auth.controller");

/**
 *  @route Post /api/auth/register
 *  @desc Register a new user
 * @access Public
 */

authRouter.post("/register", authController.registerUserController);

/**
 *  @route Post /api/auth/login
 *  @desc  login user with email and password
 * @access Public
 */
authRouter.post("/login", authController.loginUserController);

module.exports = authRouter;
