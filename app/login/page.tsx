"use client";

import { useState } from "react";
import { apiFetch } from "../../lib/api";
import { saveUser } from "../../lib/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    try {
      const res = await apiFetch("/auth/log-in/verify", {
        method: "POST",
        body: JSON.stringify({
          email,
          password,
        }),
      });

      saveUser(res.user, res.token);

      router.push("/vendors");
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen">

      <div className="bg-white p-8 shadow rounded w-80">

        <h2 className="text-xl font-bold mb-6 text-center">
          Payout System Login
        </h2>

        <input
          className="border p-2 w-full mb-4"
          placeholder="Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="border p-2 w-full mb-4"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={login}
          className="bg-blue-600 text-white w-full py-2 rounded"
        >
          Login
        </button>

      </div>
    </div>
  );
}