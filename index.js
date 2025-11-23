const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();
const db = require("./config/db");
const PORT = process.env.PORT || 5000;

const cors = require("cors");
app.use(cors());

const userRoutes = require("./routes/userroutes");
const contactRoutes = require("./routes/contactroute");

const gallleryRoutes = require("./routes/galleryRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const faqRoutes = require("./routes/faqRoutes");
const requestroutes = require("./routes/requestroute");

app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/animations", gallleryRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/services", serviceRoutes);
app.use("/api/request", requestroutes);

app.use("/", (req, res) => {
  res.json({ message: "Welcome to HomePage" });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
