import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "~/components/ui/dialog";

import { Label } from "~/components/ui/label";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";

import { PlusIcon } from "@radix-ui/react-icons";

interface CreateBaseButtonProps {
  onCreate: (data: { text: string }) => void;
}

export default function CreateBaseButton({ onCreate }: CreateBaseButtonProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          className="mt-4 mb-2 flex flex-1 cursor-pointer justify-center rounded-md bg-blue-500 text-white"
        >
          <PlusIcon /> Create
        </Button>
      </DialogTrigger>

      <DialogContent className="sm:max-w-[425px]">
        {/* REVIEW: This is an uncontrolled form. In React, it's standard practice to use controlled components,
            where the component's state is the single source of truth for the input's value.
            You should use the `useState` hook to manage the input's value and update it with an `onChange` handler. */}
        <form
          className="flex flex-1 flex-col"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const text = formData.get("text") as string;
            onCreate({ text });
          }}
        >
          <DialogHeader>
            <DialogTitle>Create new base</DialogTitle>
            <DialogDescription>
              Name your base here. Click create when you&apos;re done.
            </DialogDescription>
          </DialogHeader>

          <div className="my-5 grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="text">Title</Label>
              <Input id="text" name="text" />
            </div>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <DialogClose asChild>
              <Button type="submit">Create Base</Button>
            </DialogClose>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
