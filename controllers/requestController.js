const Request = require("../models/request");
const { sendEmail } = require("../utilis/emailservice"); // Import your existing sendEmail function
require("dotenv").config();
const createRequest = async (req, res) => {
  const { name, email, message, serviceId } = req.body;

  try {
    // Check if all required fields are present
    if (!name || !email || !message || !serviceId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Create the new request document
    const newRequest = new Request({
      name,
      email,
      message,
      serviceId,
    });
    console.log(name, email, message, serviceId);
    // Save the new request to the database
    await newRequest.save();

    // Send email to the user
    const userEmailContent = `Hi ${name},\n\nThank you for submitting your custom animation request! We will get back to you soon.\n\nBest regards,\nYour Team`;

    await sendEmail(email, "Your Custom Animation Request", userEmailContent);

    // Send email to the admin

    const adminEmail = process.env.EMAIL_USER;
    const adminName = adminEmail.split("@")[0].split(".")[0];
    const adminSubject = "New Custom Animation Request";
    const adminText = `Hello ${adminName},\n\nA New custom animation request:\n\nName: ${name}\nEmail: ${email}\nMessage: ${message}\nService ID: ${serviceId}\n\nPlease review and process this request as soon as possible.\n\nBest regards,\nYour Team`;
    await sendEmail(adminEmail, adminSubject, adminText);

    res.status(201).json({
      message:
        "Request submitted successfully. A confirmation email has been sent.",
    });
  } catch (error) {
    console.error("Error creating request:", error.message);
    res.status(500).json({
      message: "Error submitting request",
      error: error.message,
    });
  }
};

module.exports = { createRequest };
