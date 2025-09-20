import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { createServer } from "http";

const port = process.env.PORT || 3000;

const server = createServer(app);

server.listen(port, () => {
  console.log(`ChatterBox app listening on port ${port}`);
});
