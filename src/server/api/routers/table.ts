import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "~/server/api/trpc";

export const tableRouter = createTRPCRouter({
  //   Table: baseId == Base: id
  getTables: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const tables = await ctx.db.table.findMany({
        where: { baseId: input.id },
        //   orderBy: { createdAt: "desc" },
      });
      return tables; // always an array
    }),

  //   Table: id == Table: id get Column and Row
  getTableContent: protectedProcedure
    .input(z.object({ id: z.string() }))
    .query(async ({ ctx, input }) => {
      const table = await ctx.db.table.findUnique({
        where: { id: input.id },
        include: {
          columns: { orderBy: { order: "asc" } },
          rows: { include: { cell: true } },
        },
      });

      if (!table) return null;

      const view = table.rows.map((row) => {
        const rowCells = table.columns.map((col) => {
          return row.cell.find((c) => c.columnId === col.id)?.value ?? "";
        });
        return { rowId: row.id, cells: rowCells };
      });

      return {
        tableId: table.id,
        tableName: table.name,
        columns: table.columns.map((c) => ({
          id: c.id,
          name: c.name,
          type: c.type,
        })),
        rows: view,
      };
    }),
});
