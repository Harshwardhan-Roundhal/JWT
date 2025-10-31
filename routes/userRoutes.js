const express = require('express');
const router = express.Router();
const { registerUser, verification, loginUser, logoutUser, forgotPassword, verifyOTP, changePassword } = require('../controller/userController');
const isAuthenticated = require('../middlewares/isAuthenticated');
const {userSchema , validateUser} = require('../validators/userValidate');

router.post('/register', validateUser(userSchema),registerUser);
router.post('/verify', verification );
router.post('/login', loginUser );
router.post('/logout', isAuthenticated, logoutUser );
router.post('/forgot-password', forgotPassword );
router.post('/verify-otp/:email', verifyOTP );
router.post('/change-password/:email', changePassword );


module.exports = router; 