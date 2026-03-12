"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function CreatePayout() {

  const [vendors, setVendors] = useState<any[]>([]);
  const router = useRouter();

  const [form, setForm] = useState({
    vendor_id: "",
    amount: "",
    mode: "UPI",
    note: "",
  });

  useEffect(() => {
    apiFetch("/vendors").then((res) => {
      setVendors(res.data || []);
    });
  }, []);

  const submit = async (e: any) => {
    e.preventDefault();

    await apiFetch("/payouts", {
      method: "POST",
      body: JSON.stringify(form),
    });

    router.push("/payouts");
  };

  return (
    <div className="p-6 max-w-lg">

      <h1 className="text-xl font-bold mb-6">
        Create Payout
      </h1>

      <form onSubmit={submit} className="space-y-4">

        <select
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              vendor_id: e.target.value,
            })
          }
        >
          <option>Select Vendor</option>

          {vendors.map((v) => (
            <option key={v._id} value={v._id}>
              {v.name}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              amount: e.target.value,
            })
          }
        />

        <select
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              mode: e.target.value,
            })
          }
        >
          <option value="UPI">UPI</option>
          <option value="IMPS">IMPS</option>
          <option value="NEFT">NEFT</option>
        </select>

        <textarea
          placeholder="Note"
          className="border p-2 w-full"
          onChange={(e) =>
            setForm({
              ...form,
              note: e.target.value,
            })
          }
        />

        <button className="bg-black text-white px-4 py-2 rounded">
          Create Payout
        </button>

      </form>

    </div>
  );
}