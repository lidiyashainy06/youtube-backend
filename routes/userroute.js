const express = require("express");
const router = express.Router();
const{
    registerUser,
    loginUser,
    getUsers,
    getUserById,
}=require("../controllers/usercontroller");
router.post("register",registerUser);
router.post("login",loginUser);
router.get("users",getUsers);
router.get("user/:id",getUserById);
    module.exports = router
