import express from "express";
import cors from "cors";
import arrayRouter from "./Controller/arrayController.js";
import setRouter from "./Controller/setController.js";
import mapRouter from "./Controller/mapController.js";
import { objectRouter } from "./Controller/objectController.js";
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
app.use('/sets',setRouter)
app.use('/maps',mapRouter);
app.use('/objects',objectRouter);

app.listen(3000, () => {
  "server is listening on port 3000";
});
