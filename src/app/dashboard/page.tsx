import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import Link from "next/link";


const page = async () => {

  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });

  // console.log(session);
  if(!session){
    return <div className="flex flex-col items-center justify-center gap-5 mt-20">
      <h1 className="text-2xl font-bold text-red-600">Authorized users only</h1>
      <Link href={"/auth/signin"} className="bg-blue-500 px-4 py-1 rounded-md">Sign In</Link>
    </div>
  }
  
  return (
    <div>
      <h1>Dashboard</h1>
      <h1>Hello {session.user.name}</h1>
      <h1>Your email {session.user.email}</h1>
    </div>
  );
};

export default page;
