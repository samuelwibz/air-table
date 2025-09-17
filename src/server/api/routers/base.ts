import type { Base } from "@prisma/client";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const baseRouter = createTRPCRouter({
  // Fetch all bases
  getBasesByUser: protectedProcedure.query(async ({ ctx }) => {
    const bases = await ctx.db.base.findMany({
      where: { createdByUserId: ctx.session.user.id },
      orderBy: { createdAt: "desc" },
    });
    return bases; // always an array
  }),
});
