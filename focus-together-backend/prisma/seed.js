import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  await prisma.badge.createMany({
    data: [
      {
        key: "CENTURY",
        name: "Century",
        description:
          "Completed 100 focus sessions"
      },
      {
        key: "STREAK_MASTER",
        name: "Streak Master",
        description:
          "Maintained 14 day streak"
      },
      {
        key: "EARLY_BIRD",
        name: "Early Bird",
        description:
          "5 sessions before 7am"
      },
      {
        key: "TEAM_PLAYER",
        name: "Team Player",
        description:
          "Focused with 5+ people"
      },
      {
        key: "SCHOLAR",
        name: "Scholar",
        description:
          "100 focus hours"
      }
    ],
    skipDuplicates: true
  });

  const user = await prisma.user.create({
    data: {
      email: "demo@example.com",
      passwordHash: await bcrypt.hash(
        "password123",
        10
      ),
      displayName: "Alex",
      avatarInitials: "AL",
      avatarColor: "#4F46E5"
    }
  });

  const room = await prisma.room.create({
    data: {
      name: "Morning deep work",
      code: "7X2K9P",
      hostUserId: user.id,

      focusDurationSec: 1500,
      shortBreakSec: 300,
      longBreakSec: 900,

      longBreakInterval: 4,

      maxMembers: 10,

      visibility: "PUBLIC"
    }
  });

  await prisma.timerState.create({
    data: {
      roomId: room.id,
      mode: "FOCUS",
      status: "PAUSED",
      sessionNumber: 1,
      durationSec: 1500,
      remainingSec: 1500
    }
  });

  await prisma.activityEvent.create({
    data: {
      roomId: room.id,
      type: "JOINED",
      actorLabel: "Alex",
      message:
        "Alex created the room"
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
  });