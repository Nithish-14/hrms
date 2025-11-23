require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");

const db = require("../models");
const sequelize = db.sequelize;

const app = express();
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(helmet());
app.use(cors());

// Load routes
const authRoutes = require("./routes/auth.routes.js");
const employeeRoutes = require("./routes/employee.routes.js");
const teamRoutes = require("./routes/team.routes.js");
const organisationRoutes = require("./routes/organisation.routes.js");
const userRoutes = require("./routes/user.routes.js");
const errorMiddleware = require("./middlewares/error.middleware.js");
const logRoutes = require("./routes/log.routes.js");

app.use("/api/organisation", organisationRoutes);
app.use("/api/user", userRoutes);
app.use("/api/employee", employeeRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/team", teamRoutes);
app.use("/api/logs", logRoutes);

// health route
app.get("/", (req, res) => {
  res.send({ message: "HRMS backend running" });
});

app.use(errorMiddleware);

// test DB connection
(async () => {
  try {
    await sequelize.authenticate();
    console.log("DB connected successfully");

    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error("DB connection error:", err);
    process.exit(1); // stop server if DB not connected
  }
})();
// start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
