import express, { Application, Request, Response } from "express";
import cors from "cors";

import authRouter from "./routes/auth.routes";
import usersRouter from "./routes/users.routes";
import chatRouter from "./routes/chat.routes";
import errorController from "./controllers/error.controller";

const app: Application = express();

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);
// app.options("*", cors());

app.use(express.json());

app.use((req, res, next) => {
  const date = new Date().toISOString();
  console.log(`${date}: ${req.method} ${req.url}`);
  next();
});

app.get("/", (req: Request, res: Response) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to ChatterBox API",
  });
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/chats", chatRouter);

// app.all('*', (req, res, next) => {
//   next(new AppError(`Can't find ${req.originalUrl} on this server!`, 404));
// });

app.use(errorController.globalErrorHandler);

export default app;
