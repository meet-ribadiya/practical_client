"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function CreatePayout() {

  const router = useRouter();

  const [vendors, setVendors] = useState<any[]>([]);

  const [form, setForm] = useState({
    vendor_id: "",
    amount: "",
    mode: "UPI",
    note: "",
  });

  // FETCH VENDOR LIST
  useEffect(() => {

    const loadVendors = async () => {

      try {

        const res = await apiFetch("/payouts/list");
        setVendors(res.data || []);

      } catch (error) {

        console.error("Vendor API error:", error);

      }

    };

    loadVendors();

  }, []);

  const submit = async (e: any) => {

    e.preventDefault();

    try {

      await apiFetch("/payouts", {
        method: "POST",
        body: JSON.stringify({
          vendor_id: form.vendor_id,
          amount: Number(form.amount),
          mode: form.mode,
          note: form.note,
        }),
      });

      router.push("/payouts");

    } catch (error) {

      console.error("Create payout error:", error);

    }

  };

  return (
    <div className="p-6 max-w-lg">

      <h1 className="text-xl font-bold mb-6">
        Create Payout
      </h1>

      <form onSubmit={submit} className="space-y-4">

        {/* Vendor Dropdown */}
        <select
          className="border p-2 w-full"
          value={form.vendor_id}
          onChange={(e) =>
            setForm({
              ...form,
              vendor_id: e.target.value,
            })
          }
        >
          <option value="">Select Vendor</option>

          {vendors.map((vendor) => (
            <option key={vendor._id} value={vendor._id}>
              {vendor.name}
            </option>
          ))}

        </select>

        {/* Amount */}
        <input
          type="number"
          placeholder="Amount"
          className="border p-2 w-full"
          value={form.amount}
          onChange={(e) =>
            setForm({
              ...form,
              amount: e.target.value,
            })
          }
        />

        {/* Mode */}
        <select
          className="border p-2 w-full"
          value={form.mode}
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

        {/* Note */}
        <textarea
          placeholder="Note"
          className="border p-2 w-full"
          value={form.note}
          onChange={(e) =>
            setForm({
              ...form,
              note: e.target.value,
            })
          }
        />

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded"
        >
          Create Payout
        </button>

      </form>

    </div>
  );
}