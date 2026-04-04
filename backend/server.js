const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

const careerRoutes = require("./routes/careerRoutes");
const roadmapRoutes = require("./routes/roadmapRoutes");
const skillGapRoutes = require("./routes/skillGapRoutes");
const recommendationRoutes = require("./routes/recommendationRoutes");
const authRoutes = require("./routes/authRoutes");
const session = require("express-session");
const passport = require("./config/passport");
const profileRoutes = require("./routes/profileRoutes");
const progressRoutes = require("./routes/progressRoutes");
const errorHandler = require("./middleware/errorHandler");
const dashboardRoutes = require("./routes/dashboardRoutes");
const taskRoutes = require("./routes/taskRoutes");

app.use(
  session({
    secret: process.env.SESSION_SECRET || "fallback_secret_change_me",
    resave: false,
    saveUninitialized: false
  })
);


app.use(passport.initialize());
app.use(passport.session());
app.use("/api", profileRoutes);
app.use("/api", careerRoutes);
app.use("/api", roadmapRoutes);
app.use("/api", skillGapRoutes);
app.use("/api", recommendationRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", progressRoutes);
app.use("/api", dashboardRoutes);
app.use("/api", taskRoutes);
app.use(errorHandler);


app.get("/", (req, res) => {
  res.send("CareerPath AI Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});