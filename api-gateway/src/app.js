import express from "express";
import gatewayRouter from "./routes/gateway.routes.js";

const app = express();

app.use(express.json());
app.use("/api", gatewayRouter);

export default app;