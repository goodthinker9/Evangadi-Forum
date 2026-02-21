const express = require('express')
const { register, login, checkUser } = require('../controller/userController.js')
const authMiddleware = require("../middleware/authMiddleware.js")
const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.get('/check', authMiddleware, checkUser)

module.exports = router;