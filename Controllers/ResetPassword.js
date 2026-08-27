const User = require("../models/User");
const mailSender = require("../Utills/mailSender");
const bcrypt = require("bcrypt");
const crypto = require("crypto");

// reset password token
exports.resentPassToken = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: "email is required",
            });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "email is not registered",
            });
        }

        const token = crypto.randomUUID();

        await User.findOneAndUpdate(
            { email },
            {
                token,
                resetpassExpires: Date.now() + 5 * 60 * 1000,
            },
            { new: true }
        );

        const url = `http://localhost:3000/update-password/${token}`;

        await mailSender(
            email,
            "password reset link",
            `password reset link: ${url}`
        );

        return res.status(200).json({
            success: true,
            message: "email sent successfully, check your email and change the password",
        });
    } catch (err) {
        console.log(err);
        return res.status(500).json({
            success: false,
            message: "error while sending the mail",
        });
    }
};

// reset password
exports.resetpassword = async (req, res) => {
    try {
        const { password, confirmpassword, token } = req.body;

        if (!password || !confirmpassword || !token) {
            return res.status(400).json({
                success: false,
                message: "all fields are required",
            });
        }

        if (password !== confirmpassword) {
            return res.status(400).json({
                success: false,
                message: "passwords are not matching",
            });
        }

        const userdetails = await User.findOne({ token });

        if (!userdetails) {
            return res.status(400).json({
                success: false,
                message: "token is invalid",
            });
        }

        if (userdetails.resetpassExpires < Date.now()) {
            return res.status(400).json({
                success: false,
                message: "token is expired, please regenerate the token",
            });
        }

        const hashpassword = await bcrypt.hash(password, 10);

        await User.findOneAndUpdate(
            { token },
            {
                password: hashpassword,
                token: undefined,
                resetpassExpires: undefined,
            },
            { new: true }
        );

        return res.status(200).json({
            success: true,
            message: "password reset successfully",
        });
    } catch (err) {
        console.log("error in reseting the password", err);
        return res.status(500).json({
            success: false,
            message: "error during the reset the password",
        });
    }
};
