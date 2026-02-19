require("dotenv").config();
const express = require("express");
const productRouter = require("./routers/product.routes");
const authRouter = require("./routers/auth.routes");
const cartRouter = require("./routers/cart.routes");
const userRouter = require("./routers/user.routes");
const connectToDB = require("./config/db");
const cookieParser = require("cookie-parser");
const authMiddleware = require("./middlewares/auth.middleware");
const cors = require("cors");
const cacheInstance = require("./services/cache.service");

const app = express();
connectToDB();

cacheInstance.on("connect", () => {
  console.log("redis connected");
});

cacheInstance.on("error", (err) => {
  console.log("error on connecting redis", err);
});

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  }),
);

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/products", productRouter);
app.use("/api/v1/cart", authMiddleware, cartRouter);
app.use("/api/v1/users", userRouter)

const port = process.env.PORT || 4000;

app.listen(port, () => {
  console.log(`Server is listening on port : ${port}`);
});
