/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { z } from "zod";

import {
  createTRPCRouter,
  protectedProcedure,
  publicProcedure,
} from "~/server/api/trpc";

export const postRouter = createTRPCRouter({
  hello: publicProcedure
    .input(z.object({ text: z.string() }))
    .query(({ input }) => {
      return {
        greeting: `Hello ${input.text}`,
      };
    }),

  create: protectedProcedure
    .input(z.object({ name: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return ctx.db.post.create({
        data: {
          name: input.name,
          createdBy: { connect: { id: ctx.session.user.id } },
        },
      });
    }),

  getBasesByUser: protectedProcedure.query(async ({ ctx }) => {
    // const userId = ctx.session.user.id; // 👈 guaranteed by protectedProcedure
    const userId = ctx.session.user.id;
    const bases = await ctx.db.base.findMany({
      where: {
        createdByUserId: userId,
      },
      // include: { tables: true },
    });
    return bases.length ? bases : null;
  }),
  // getLatest: protectedProcedure.query(async ({ ctx }) => {
  //   const post = await ctx.db.post.findFirst({
  //     orderBy: { createdAt: "desc" },
  //     where: { createdBy: { id: ctx.session.user.id } },
  //   });

  //   return post ?? null;
  // }),

  // getTableWithData: publicProcedure
  //   .input(z.object({ tableId: z.string() }))
  //   .query(async ({ ctx, input }) => {
  //     const table = await ctx.db.table.findUnique({
  //       where: { id: input.tableId },
  //       include: {
  //         columns: { orderBy: { order: "asc" } },
  //         rows: {
  //           include: {
  //             cell: true,
  //           },
  //         },
  //       },
  //     });

  //     if (!table) return null;

  //     // Transform into a row/column friendly shape
  //     const rows = table.rows.map((row) => {
  //       const rowData: Record<string, string> = {};
  //       for (const cell of row.cell) {
  //         rowData[cell.columnId] = cell.value;
  //       }
  //       return { id: row.id, ...rowData };
  //     });

  //     return {
  //       id: table.id,
  //       name: table.name,
  //       columns: table.columns,
  //       rows,
  //     };
  //   }),

  getSecretMessage: protectedProcedure.query(() => {
    return "you can now see this secret message!";
  }),
});
