const express = require("express");
const authRouter = express.Router();
const authController = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");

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

/**
 * @route Get /api/auth/logout
 * @desc Logout user and blacklist the token
 * @access public
 */
authRouter.get("/logout", authController.logoutUserController);

/**
 * @route Get /api/auth/get-me
 * @description Get the logged in user details
 * @access Private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController)

module.exports = {authRouter};
