"use client";

import { auth } from "~/server/auth";
import Image from "next/image";
import { signIn } from "next-auth/react";
import AirTableIcon from "~/atoms/AirTableIcon";
// import { api } from "~/trpc/server";

export default function SignInPage() {
  // const hello = await api.post.hello({ text: "from tRPC" });
  // const session = await auth();

  return (
    <div className="m-auto flex h-screen items-center justify-center gap-30">
      <div className="flex flex-col gap-5">
        <div className="flex flex-col">
          <AirTableIcon className="size-20" />
          <div className="text-2xl font-bold">Sign in to AirTable</div>
        </div>
        <button
          onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
          className="rounded bg-black px-6 py-2 text-white hover:bg-gray-600"
        >
          Sign in with Google
        </button>
      </div>
      <Image
        src="https://picsum.photos/seed/300/600/800.webp?grayscale"
        alt="signin image"
        className="rounded-2xl"
        width={550}
        height={800}
      />
    </div>
  );
}
