"use client";

import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { FormEvent, useState } from "react";

const SignUpPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const { data, error } = await authClient.signUp.email(
      {
        name: name, // required
        email: email, // required
        password: password, // required
        callbackURL: "/dashboard",
      },
      {
        onRequest: (ctx) => {
          console.log("making the request");
        },
        onSuccess: (ctx) => {
          redirect("/dashboard");
        },
        onError: (ctx) => {
          console.error("Some error occured", ctx);
        },
      }
    );

    console.log(data);
    








    
    // console.log(
    //   `Your name is: ${name} and email is: ${email} and password is: ${password}`
    // );

    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div className="bg-neutral-800 max-w-sm mx-auto mt-5 rounded-md p-5">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center gap-5"
      >
        <h1>Sign up</h1>
        <input
          type="text"
          required
          placeholder="Enter full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-500 p-1 rounded-md w-full"
        />
        <input
          type="email"
          required
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-500 p-1 rounded-md w-full"
        />
        <input
          type="password"
          required
          placeholder="Enter a strong password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="border border-gray-500 p-1 rounded-md w-full"
        />
        <button className="bg-blue-500 w-20 py-1 rounded-md">Submit</button>
      </form>
    </div>
  );
};

export default SignUpPage;
