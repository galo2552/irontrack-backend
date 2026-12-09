import express from "express";
import cors from "cors";
import morgan from "morgan";
import path from "path";
import __dirname from "./dirname.js";
import { environment } from "./config/environment.js";
import { authRouter } from "./routes/auth.routes.js";
import { userRouter } from "./routes/user.routes.js";
import { exerciseRouter } from "./routes/exercise.routes.js";
import { routineRouter } from "./routes/routine.routes.js";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  })
);
app.use(morgan(environment.ENVIRONMENT));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok", service: "IronTrack API" });
});

app.use("/api/auth", authRouter);
app.use("/api/users", userRouter);
app.use("/api/exercises", exerciseRouter);
app.use("/api/routines", routineRouter);

app.use(errorHandler);

app.listen(environment.PORT, () => {
  console.log(`IronTrack API corriendo en http://localhost:${environment.PORT}`);
});