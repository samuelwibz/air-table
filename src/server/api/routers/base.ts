import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const baseRouter = createTRPCRouter({
  //  Base: createdByUserId == User: id
  getBasesByUser: protectedProcedure.query(async ({ ctx }) => {
    const bases = await ctx.db.base.findMany({
      where: { createdByUserId: ctx.session.user.id },
      orderBy: { createdAt: "desc" },
    });
    return bases; // always an array
  }),

  createBase: protectedProcedure
    .input(z.object({ text: z.string() }))
    .mutation(async ({ ctx, input }) => {
      // Step 1: Create the Base
      const base = await ctx.db.base.create({
        data: {
          name: input.text,
          createdByUserId: ctx.session.user.id,
        },
      });

      // Step 2: Create a placeholder Table
      const table = await ctx.db.table.create({
        data: {
          name: "New Table",
          baseId: base.id,
        },
      });

      // Step 3: Create placeholder Columns
      const columns = await ctx.db.column.createMany({
        data: [
          { name: "Column 1", type: "text", order: 0, tableId: table.id },
          { name: "Column 2", type: "text", order: 1, tableId: table.id },
        ],
      });

      // Step 4: Fetch created column IDs
      const createdColumns = await ctx.db.column.findMany({
        where: { tableId: table.id },
      });

      // Step 5: Create a placeholder Row
      const row = await ctx.db.row.create({
        data: {
          tableId: table.id,
        },
      });

      // Step 6: Create placeholder Cells for the row
      const cellData = createdColumns.map((col) => ({
        value: "",
        rowId: row.id,
        columnId: col.id,
      }));
      await ctx.db.cell.createMany({ data: cellData });

      // Step 7: Return the full base with table, columns, row, and cells if needed
      return {
        base,
        table,
        columns: createdColumns,
        rows: [row],
        cells: cellData,
      };
    }),

  //  Base: id == Base: id
  deleteBase: protectedProcedure
    .input(z.object({ id: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return await ctx.db.base.delete({
        where: { id: input.id },
      });
    }),

  //  Base: id == Base: id
  updateBase: protectedProcedure
    .input(z.object({ id: z.string(), text: z.string() }))
    .mutation(async ({ ctx, input }) => {
      return await ctx.db.base.update({
        where: { id: input.id },
        data: { name: input.text },
      });
    }),
});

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
