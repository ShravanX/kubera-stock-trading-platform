require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { UserModel } = require("./model/UserModel");
const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3002;

// =====================================
// GET ALL HOLDINGS FOR LOGGED-IN USER
// =====================================
app.get("/allHoldings", authMiddleware, async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({
      userId: req.user.userId,
    });

    return res.status(200).json(allHoldings);
  } catch (error) {
    console.error("Error fetching holdings:", error);

    return res.status(500).json({
      message: "Failed to fetch holdings.",
    });
  }
});

// =====================================
// GET ALL POSITIONS FOR LOGGED-IN USER
// =====================================
app.get("/allPositions", authMiddleware, async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({
      userId: req.user.userId,
    });

    return res.status(200).json(allPositions);
  } catch (error) {
    console.error("Error fetching positions:", error);

    return res.status(500).json({
      message: "Failed to fetch positions.",
    });
  }
});

// =====================================
// GET ALL ORDERS FOR LOGGED-IN USER
// =====================================
app.get("/allOrders", authMiddleware, async (req, res) => {
  try {
    const allOrders = await OrdersModel.find({
      userId: req.user.userId,
    }).sort({ _id: -1 });

    return res.status(200).json(allOrders);
  } catch (error) {
    console.error("Error fetching orders:", error);

    return res.status(500).json({
      message: "Failed to fetch orders.",
    });
  }
});

// =====================================
// BUY ORDER
// =====================================
app.post("/newOrder", authMiddleware, async (req, res) => {
  try {
    const { name, qty, price, mode } = req.body;
    const userId = req.user.userId;

    const stockName =
      typeof name === "string" ? name.trim() : "";

    const buyQty = Number(qty);
    const buyPrice = Number(price);

    // Validate request
    if (
      !stockName ||
      !Number.isInteger(buyQty) ||
      buyQty <= 0 ||
      !Number.isFinite(buyPrice) ||
      buyPrice <= 0 ||
      mode !== "BUY"
    ) {
      return res.status(400).json({
        message: "Invalid BUY order details.",
      });
    }

    // Find this user's holding for the stock
    let holding = await HoldingsModel.findOne({
      name: stockName,
      userId: userId,
    });

    if (holding) {
      // Update existing holding
      const oldQty = Number(holding.qty);
      const oldAvg = Number(holding.avg);

      const newQty = oldQty + buyQty;

      const newAvg =
        (oldQty * oldAvg + buyQty * buyPrice) / newQty;

      holding.qty = newQty;
      holding.avg = Number(newAvg.toFixed(2));
      holding.price = buyPrice;

      await holding.save();
    } else {
      // Create a new holding.
      // userId is required by HoldingsSchema.
      holding = await HoldingsModel.create({
        userId: userId,
        name: stockName,
        qty: buyQty,
        avg: buyPrice,
        price: buyPrice,
        net: "0.00%",
        day: "0.00%",
      });
    }

    // Save the order for this user
    const newOrder = await OrdersModel.create({
      userId: userId,
      name: stockName,
      qty: buyQty,
      price: buyPrice,
      mode: "BUY",
    });

    return res.status(201).json({
      message: "Buy order placed and holdings updated successfully!",
      order: newOrder,
      holding: holding,
    });
  } catch (error) {
    console.error("BUY ORDER ERROR:", error);

    return res.status(500).json({
      message: "Failed to process BUY order.",
    });
  }
});

// =====================================
// SELL ORDER
// =====================================
app.post("/sellOrder", authMiddleware, async (req, res) => {
  try {
    const { name, qty, price } = req.body;
    const userId = req.user.userId;

    const stockName =
      typeof name === "string" ? name.trim() : "";

    const sellQty = Number(qty);
    const sellPrice = Number(price);

    // Validate request
    if (
      !stockName ||
      !Number.isInteger(sellQty) ||
      sellQty <= 0 ||
      !Number.isFinite(sellPrice) ||
      sellPrice <= 0
    ) {
      return res.status(400).json({
        message: "Invalid sell order details.",
      });
    }

    // Only search this user's holdings
    const holding = await HoldingsModel.findOne({
      name: stockName,
      userId: userId,
    });

    if (!holding) {
      return res.status(404).json({
        message: "You do not own this stock.",
      });
    }

    if (Number(holding.qty) < sellQty) {
      return res.status(400).json({
        message: `Insufficient shares. You own ${holding.qty}.`,
      });
    }

    // Record the SELL order
    const newOrder = await OrdersModel.create({
      userId: userId,
      name: stockName,
      qty: sellQty,
      price: sellPrice,
      mode: "SELL",
    });

    // Remove the holding or reduce its quantity
    if (Number(holding.qty) === sellQty) {
      await HoldingsModel.deleteOne({
        _id: holding._id,
        userId: userId,
      });
    } else {
      holding.qty = Number(holding.qty) - sellQty;
      await holding.save();
    }

    return res.status(201).json({
      message: "Shares sold successfully!",
      order: newOrder,
    });
  } catch (error) {
    console.error("SELL ORDER ERROR:", error);

    return res.status(500).json({
      message: "Failed to process sell order.",
    });
  }
});

// =====================================
// SIGNUP / REGISTER
// =====================================
app.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const cleanName =
      typeof name === "string" ? name.trim() : "";

    const cleanEmail =
      typeof email === "string"
        ? email.trim().toLowerCase()
        : "";

    if (!cleanName || !cleanEmail || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required.",
      });
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        message: "Enter a valid email address.",
      });
    }

    if (
      typeof password !== "string" ||
      password.length < 8
    ) {
      return res.status(400).json({
        message: "Password must contain at least 8 characters.",
      });
    }

    const existingUser = await UserModel.findOne({
      email: cleanEmail,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await UserModel.create({
      name: cleanName,
      email: cleanEmail,
      password: hashedPassword,
    });

    return res.status(201).json({
      message: "Account created successfully. You can now log in.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "An account with this email already exists.",
      });
    }

    console.error("Signup error:", error);

    return res.status(500).json({
      message: "Unable to create your account.",
    });
  }
});

// =====================================
// LOGIN
// =====================================
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const cleanEmail =
      typeof email === "string"
        ? email.trim().toLowerCase()
        : "";

    if (
      !cleanEmail ||
      typeof password !== "string" ||
      !password
    ) {
      return res.status(400).json({
        message: "Email and password are required.",
      });
    }

    const user = await UserModel.findOne({
      email: cleanEmail,
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Invalid email or password.",
      });
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not configured.");
    }

    const token = jwt.sign(
      {
        userId: user._id.toString(),
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );

    return res.status(200).json({
      message: "Login successful.",
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    console.error("Login error:", error);

    return res.status(500).json({
      message: "Unable to log in.",
    });
  }
});

// =====================================
// START SERVER
// =====================================
async function startServer() {
  try {
    if (!process.env.MONGO_URL) {
      throw new Error("MONGO_URL is missing from .env");
    }

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is missing from .env");
    }

    await mongoose.connect(process.env.MONGO_URL);

    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Backend startup failed:", error.message);
    process.exit(1);
  }
}

startServer();
