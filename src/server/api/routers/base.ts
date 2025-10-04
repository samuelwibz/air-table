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
    .input(z.object({ text: z.string().min(1, "Base name cannot be empty.") })) // REVIEW: Added .min(1) to prevent creating bases with empty names. Always validate inputs.
    .mutation(async ({ ctx, input }) => {
      // REVIEW (SOLID Principles): This mutation violates the Single Responsibility Principle (SRP).
      // Its responsibility should be to *only* create a base. However, it also knows how to create a default table,
      // columns, rows, and cells. This tight coupling makes the code hard to maintain and reuse.
      // A better, industry-standard approach would be to have this mutation call a separate function or service,
      // e.g., `createDefaultTableForBase(base.id)`, which would encapsulate the logic for creating the default content.
      // This would make the `createBase` mutation simpler and the table creation logic reusable.

      // REVIEW: This series of database calls should be wrapped in a transaction.
      // If any step fails (e.g., creating the table), the previously created base will still exist,
      // leaving the database in an inconsistent state. Use `ctx.db.$transaction([...])` to ensure
      // all these operations succeed or fail together.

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

      // REVIEW: This is an unnecessary database query. `createMany` does not return the created records,
      // but for a small, fixed number of columns like this, it's better to create them individually
      // in the transaction to get their IDs back without a separate fetch.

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
      // REVIEW: CRITICAL SECURITY VULNERABILITY
      // This mutation deletes a base by its ID without checking if the user making the request
      // is the owner of the base. Any authenticated user could delete any other user's data.
      // You must add an authorization check here. Fetch the base first, verify that
      // `base.createdByUserId` matches `ctx.session.user.id`, and only then proceed with deletion.
      return await ctx.db.base.delete({
        where: { id: input.id },
      });
    }),

  //  Base: id == Base: id
  updateBase: protectedProcedure
    .input(z.object({ id: z.string(), text: z.string() }))
    .input(z.object({ id: z.string(), text: z.string().min(1, "Base name cannot be empty.") })) // REVIEW: Added .min(1) for validation.
    .mutation(async ({ ctx, input }) => {
      // REVIEW: CRITICAL SECURITY VULNERABILITY
      // Similar to deleteBase, this allows any user to update any base.
      // You must add an authorization check to ensure the user owns this base before updating.
      return await ctx.db.base.update({
        where: { id: input.id },
        data: { name: input.text },
      });
    }),
});

// REVIEW: Dead code should be removed from the codebase.
// If this is for future reference, it should be in a design document or a feature branch,
// not commented out in the main codebase.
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
