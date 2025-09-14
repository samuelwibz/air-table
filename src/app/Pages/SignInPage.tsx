import { getUserSession } from "~/server/db";

export default async function SignInPage() {
  const user = await getUserSession();
  return <div>{JSON.stringify(user)}</div>;
}
