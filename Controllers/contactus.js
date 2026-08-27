const User = require("../models/User");
const mailSender = require("../Utills/mailSender");

exports.contactUs = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Message is required",
      });
    }

    // Fetch user details
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // ==========================
    // Mail to User
    // ==========================
    await mailSender(
      user.email,
      "Thank You for Contacting Us",
      `
      <h2>Hello ${user.firstName},</h2>

      <p>Thank you for contacting us.</p>

      <p>We have received your message and our team will contact you shortly.</p>

      <br>

      <b>Your Message:</b>
      <p>${message}</p>

      <br>

      <p>Regards,</p>
      <h3>StudyNotion Team</h3>
      `
    );

    // ==========================
    // Mail to Admin
    // ==========================
    await mailSender(
      process.env.MAIL_USER,
      "New Contact Request",
      `
      <h2>New Contact Request</h2>

      <p><b>Name:</b> ${user.firstName} ${user.lastName}</p>
      <p><b>Email:</b> ${user.email}</p>
      <p><b>Contact Number:</b> ${user.contactNumber}</p>
      <p><b>User ID:</b> ${user._id}</p>

      <hr>

      <p><b>Message:</b></p>

      <p>${message}</p>
      `
    );

    return res.status(200).json({
      success: true,
      message: "Message sent successfully",
    });

  } catch (error) {
    console.log(error);

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};