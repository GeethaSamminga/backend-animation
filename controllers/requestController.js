const Request = require("../models/request");
const { sendEmail } = require("../utilis/emailservice"); 
require("dotenv").config();
const createRequest = async (req, res) => {
  const { name, email, message, serviceId } = req.body;

  try {console.log("REQ BODY:", req.body);

    if (!name || !email || !message || !serviceId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newRequest = new Request({
      name,
      email,
      message,
      serviceId,
    });
    console.log(name, email, message, serviceId);
    await newRequest.save();

    const userEmailContent = `Hi ${name},\n\nThank you for submitting your custom animation request! We will get back to you soon.\n\nBest regards,\nYour Team`;

    await sendEmail(email, "Your Custom Animation Request", userEmailContent);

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
