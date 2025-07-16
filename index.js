const express = require("express");
const app = express();
// env files
const dotenv = require("dotenv");
dotenv.config();
// import database
const db = require("./config/db");
const PORT = process.env.PORT || 5000;
// cors
const cors = require("cors");
app.use(cors());

// routes import
const userRoutes = require("./routes/userroutes");
const contactRoutes = require("./routes/contactroute");

const gallleryRoutes = require("./routes/galleryRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const faqRoutes = require("./routes/faqRoutes");
const requestroutes = require("./routes/requestroute");
// middleware
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/animations", gallleryRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/request", requestroutes);

// home route
app.use("/", (req, res) => {
  res.json({ message: "Welcome to HomePage" });
});
// // ------------------------------
// // ✅ 404 Not Found Handler
// // ------------------------------
// app.use((req, res, next) => {
//   res.status(404).json({ error: "Route not found" });
// });

// // ------------------------------
// // ✅ Global Error Handler
// // ------------------------------
// app.use((err, req, res, next) => {
//   console.error(err.stack); // for debugging (optional)
//   res.status(err.status || 500).json({
//     error: {
//       message: err.message || "Internal Server Error",
//     },
//   });
// });
//  listen port

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
