import "dotenv/config.js";

// console.log(process.env.DATABASE_URL)

import prisma from "./utils/prisma";

import app from "./app";
import { createServer } from "http";
import initSocket from "./config/socket";

async function main() {
  await prisma.$connect();

  const port = process.env.PORT || 3000;

  const server = createServer(app);

  initSocket(server);

  server.listen(port, () => {
    console.log(`ChatterBox app listening on port ${port}`);
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch((error) => {
    console.log(error);
    process.exit(1);
  });
