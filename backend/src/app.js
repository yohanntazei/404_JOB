const express = require("express");
const helmet = require("helmet");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");
const offersRoutes = require("./routes/offers.routes");
const adminRoutes = require("./routes/admin.routes");
const ingestRoutes = require("./routes/ingest.routes");
const statsRoutes = require("./routes/stats.routes");
const companyRoutes = require("./routes/company.routes");
const { apiLimiter } = require("./middlewares/rateLimit.middleware");
const { notFound, errorHandler } = require("./middlewares/error.middleware");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(apiLimiter);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "job-aggregator-backend",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/offers", offersRoutes);
app.use("/api/stats", statsRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ingest", ingestRoutes);
app.use("/api/company", companyRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
