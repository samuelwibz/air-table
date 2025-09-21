import { redirect } from "next/navigation";
import { auth } from "~/server/auth";
// import { api } from "~/trpc/server";

// import DashboardPage from "./Pages/DashboardPage";

export default async function Home() {
  const session = await auth();
  if (session?.user) {
    // User is signed in → redirect to dashboard
    redirect("/dashboard");
  } else {
    // Not signed in → redirect to sign in
    redirect("/signin");
  }
}
