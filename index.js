import express from "express";
import cors from "cors";
import arrayRouter from "./Controller/arrayController.js";
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    timestamp: new Date().toISOString(),
    port: this.port,
  });
});

app.use('/arrays',arrayRouter);

app.listen(3000, () => {
  "server is listening on port 3000";
});
