"use client";

import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import Link from "next/link";

export default function PayoutPage() {

  const [payouts, setPayouts] = useState<any[]>([]);
  const [role, setRole] = useState("");

  const loadPayouts = async () => {
    try {
      const res = await apiFetch("/payouts");
      setPayouts(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {

    loadPayouts();

    const userString = localStorage.getItem("user");

    if (userString) {
      const user = JSON.parse(userString);
      setRole(user.role);
    }

  }, []);

  const submit = async (id: string) => {

    await apiFetch(`/payouts/${id}/submit`, {
      method: "POST",
    });

    loadPayouts();
  };

  const approve = async (id: string) => {

    await apiFetch(`/payouts/${id}/vendors/approve`, {
      method: "POST",
    });

    loadPayouts();
  };

  const reject = async (id: string) => {

    const reason = prompt("Enter rejection reason");

    await apiFetch(`/payouts/${id}/vendors/reject`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });

    loadPayouts();
  };

  return (
    <div className="p-6">

      <div className="flex justify-between mb-6">

        <h1 className="text-xl font-bold">
          Payouts
        </h1>

        {role === "OPS" && (
          <Link
            href="/payouts/create"
            className="bg-black text-white px-4 py-2 rounded"
          >
            Create Payout
          </Link>
        )}

      </div>

      <table className="w-full border">

        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Vendor</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Mode</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>

        <tbody>

          {payouts.map((p) => (

            <tr key={p._id} className="border-t">

              <td className="p-2">
                {p.vendor_id?.name}
              </td>

              <td className="p-2">
                ₹{p.amount}
              </td>

              <td className="p-2">
                {p.mode}
              </td>

              <td className="p-2">

                <span
                  className={`px-2 py-1 rounded text-white text-sm
                  ${p.status === "Draft" && "bg-gray-500"}
                  ${p.status === "Submitted" && "bg-yellow-500"}
                  ${p.status === "Approved" && "bg-green-600"}
                  ${p.status === "Rejected" && "bg-red-600"}
                `}
                >
                  {p.status}
                </span>

              </td>

              <td className="p-2 flex gap-2">

                {role === "OPS" && p.status === "Draft" && (
                  <button
                    onClick={() => submit(p._id)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                  >
                    Submit
                  </button>
                )}

                {role === "FINANCE" && p.status === "Submitted" && (
                  <>
                    <button
                      onClick={() => approve(p._id)}
                      className="bg-green-500 text-white px-3 py-1 rounded"
                    >
                      Approve
                    </button>

                    <button
                      onClick={() => reject(p._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded"
                    >
                      Reject
                    </button>
                  </>
                )}

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}