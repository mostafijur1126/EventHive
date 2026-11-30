import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.route.js";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send({ message: "Welcome to the server!" });
});

app.use("/api/v1/auth", authRouter);

export default app;
