import "dotenv/config";
import express from "express";
import cors from "cors";
import { tasksRouter } from "./routes/tasks.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/tasks", tasksRouter);
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  if ((err as any).type === "entity.parse.failed") return res.status(400).json({ error: "Invalid JSON" });
  console.error(err);
  res.status(500).json({ error: "Internal server error" });
});
const port = Number(process.env.PORT) || 3001;
app.listen(port, () => console.log(`API on http://localhost:${port}`));
