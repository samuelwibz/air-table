// hooks/useBaseMutations.ts
import { api } from "~/trpc/react";

export function useTableMutations() {
  const utils = api.useUtils();

  const createRow = api.table.createRow.useMutation({
    onSuccess: async () => {
      await utils.table.invalidate();
    },
  });
  return { createRow };
}
