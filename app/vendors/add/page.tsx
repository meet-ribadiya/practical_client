"use client";

import { useState } from "react";
import Navbar from "../../../components/Navbar";
import { apiFetch } from "../../../lib/api";
import { useRouter } from "next/navigation";

export default function AddVendor() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [upi, setUpi] = useState("");
  const [account, setAccount] = useState("");
  const [ifsc, setIfsc] = useState("");

  const save = async () => {
    try {
      await apiFetch("/vendors", {
        method: "POST",
        body: JSON.stringify({
          name,
          upi_id: upi,
          bank_account: account,
          ifsc: ifsc,
        }),
      });

      router.push("/vendors");
    } catch (err: any) {
      alert("Failed to create vendor");
    }
  };

  return (
    <>
      <Navbar />

      <div className="p-6 max-w-md">
        <h2 className="text-xl font-bold mb-6">
          Add Vendor
        </h2>

        <input
          className="border p-2 w-full mb-3"
          placeholder="Vendor Name"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="UPI ID"
          onChange={(e) => setUpi(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-3"
          placeholder="Bank Account"
          onChange={(e) => setAccount(e.target.value)}
        />

        <input
          className="border p-2 w-full mb-4"
          placeholder="IFSC Code"
          onChange={(e) => setIfsc(e.target.value)}
        />

        <button
          onClick={save}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save Vendor
        </button>
      </div>
    </>
  );
}