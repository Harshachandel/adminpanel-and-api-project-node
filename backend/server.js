const express = require("express");
const app = express();
const { dbConfig } = require("./config/db");
require("dotenv").config();

const port = process.env.PORT || 3000;

// DB connection
dbConfig();

// ✅ 2. CORS middleware (VERY IMPORTANT)
const cors = require("cors");

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);


// Body parsers
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes import
const categoryRoute = require("./routes/category.route");
const subCategoryRoute = require("./routes/subCategory.route");
const productRoute = require("./routes/product.route");


// API routes
app.use("/api/category", categoryRoute);
app.use("/api/subcategory", subCategoryRoute);
app.use("/api/product", productRoute);

// Test route
app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Server start
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
