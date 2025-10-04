// hooks/useBaseMutations.ts
import { api } from "~/trpc/react";

export function useBaseMutations() {
  const utils = api.useUtils();

  const createBase = api.base.createBase.useMutation({
    onSuccess: async () => {
      await utils.base.invalidate();
    },
  });

  // REVIEW: This optimistic update implementation is incorrect for a `create` mutation.
  // You cannot add the new item to the cache without a proper ID, as `text` is not a valid `Base` object.
  // This will cause UI errors when trying to interact with the optimistically added item.
  // Remove this commented-out code or implement it correctly by generating a temporary client-side ID.

  //   async onMutate({ text }) {
  //     await utils.base.getBasesByUser.cancel();
  //     const prevData = utils.base.getBasesByUser.getData();
  //     // Optimistic Update implementation
  //     utils.base.getBasesByUser.setData(undefined, (old) =>
  //       old ? [...old, text] : [text],
  //     );
  //     return { prevData };
  //   },
  //   onError(err, newBase, ctx) {
  //     utils.base.getBasesByUser.setData(undefined, ctx?.prevData);
  //   },
  //   onSettled() {
  //     void utils.base.getBasesByUser.invalidate();
  //   },
  // });
  // });

  const updateBase = api.base.updateBase.useMutation({
    async onMutate(newBase) {
      await utils.base.getBasesByUser.cancel();
      const prevData = utils.base.getBasesByUser.getData();
      utils.base.getBasesByUser.setData(undefined, (old) =>
        old
          ? old.map((base) =>
            base.id === newBase.id ? { ...base, name: newBase.text } : base,
          )
          : [],
      );
      return { prevData };
    },
    onError(_err, _newBase, ctx) {
      utils.base.getBasesByUser.setData(undefined, ctx?.prevData);
    },
    onSettled() {
      void utils.base.getBasesByUser.invalidate();
    },
  });

  const deleteBase = api.base.deleteBase.useMutation({
    async onMutate({ id }) {
      await utils.base.getBasesByUser.cancel();
      const prevData = utils.base.getBasesByUser.getData();
      utils.base.getBasesByUser.setData(undefined, (old) =>
        old ? old.filter((base) => base.id !== id) : [],
      );
      return { prevData };
    },
    onError(_err, _newBase, ctx) {
      utils.base.getBasesByUser.setData(undefined, ctx?.prevData);
    },
    onSettled() {
      void utils.base.getBasesByUser.invalidate();
    },
  });

  return {
    createBase,
    updateBase,
    deleteBase,
  };
}
