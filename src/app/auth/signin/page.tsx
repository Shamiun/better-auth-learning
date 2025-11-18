"use client";

import { authClient } from "@/lib/auth-client";
import React, { FormEvent, useEffect, useState } from "react";

const SignInPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  // const {
  //   data: session,
  //   isPending, //loading state
  //   error, //error object
  //   refetch, //refetch the session
  // } = authClient.useSession();


  // useEffect(()=>{

  //   if(session){
  //     redirect("/dashboard")
  //   }


  // }, [session])
  



  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    const { data, error } = await authClient.signIn.email(
      {
        email,
        password,
        callbackURL: "/dashboard",
        rememberMe: false,
      },
      {
        //callbacks
      }
    );
    setEmail("");
    setPassword("");
  };

  

  return (
    <div className="bg-neutral-800 max-w-sm mx-auto mt-5 rounded-md p-5">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-5"
      >
        <h1>Sign In</h1>
        <input
          type="email"
          required
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-500 p-1 rounded-md w-full"
        />
        <input
          type="password"
          required
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-500 p-1 rounded-md w-full"
        />
        <button className="bg-blue-500 w-20 py-1 rounded-md">Submit</button>
      </form>
    </div>
  );
};

export default SignInPage;
