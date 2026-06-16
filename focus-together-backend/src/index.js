import express from "express";
import cors from "cors";
import { env } from "./config/env.js";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true
  })
);

app.use(express.json());

app.get("/", (_, res) => {
  res.json({
    message:
      "Focus Together Backend Running"
  });
});

app.listen(env.PORT, () => {
  console.log(
    `Server running on port ${env.PORT}`
  );
});