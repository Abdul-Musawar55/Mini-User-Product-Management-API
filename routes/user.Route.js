const express = require("express");
const router = express.Router();

const { createUser, getUser, getUserById, DeleteUser} = require("../controllers/userController");


router.post("/create", createUser);

router.get("/", getUser);

router.get("/:id", getUserById );

router.delete("/:id", DeleteUser);

module.exports = router;