import { prisma } from "../db/prisma.js";

const CHARS =
  "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export async function generateRoomCode() {
  while (true) {
    let code = "";

    for (let i = 0; i < 6; i++) {
      code +=
        CHARS[
          Math.floor(Math.random() * CHARS.length)
        ];
    }

    const exists = await prisma.room.findUnique({
      where: { code }
    });

    if (!exists) {
      return code;
    }
  }
}