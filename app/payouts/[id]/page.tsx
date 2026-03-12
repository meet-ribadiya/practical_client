"use client";

import { useEffect, useState } from "react";
import Navbar from "../../../components/Navbar";
import { apiFetch } from "../../../lib/api";
import { getUser } from "../../../lib/auth";
import { useParams } from "next/navigation";

export default function Detail() {
  const params = useParams();
  const id = params?.id as string;

  const [payout, setPayout] = useState<any>(null);

  const load = async () => {
    const res = await apiFetch(`/payouts/${id}`);
    setPayout(res.data);
  };

  useEffect(() => {
    if (id) load();
  }, [id]);

  const submit = async () => {
    await apiFetch(`/payouts/${id}/submit`, {
      method: "POST",
    });

    load();
  };

  const approve = async () => {
    await apiFetch(`/payouts/${id}/vendors/approve`, {
      method: "POST",
    });

    load();
  };

  const reject = async () => {
    const reason = prompt("Reason");

    if (!reason) return;

    await apiFetch(`/payouts/${id}/vendors/reject`, {
      method: "POST",
      body: JSON.stringify({ reason }),
    });

    load();
  };

  const user = getUser();

  if (!payout) return <div>Loading...</div>;

  return (
    <>
      <Navbar />

      <div style={{ padding: 20 }}>
        <h2>Payout Detail</h2>

        <p>Vendor: {payout.vendor_id?.name}</p>
        <p>Amount: ₹{payout.amount}</p>
        <p>Mode: {payout.mode}</p>
        <p>Status: {payout.status}</p>

        {user?.role === "OPS" && payout.status === "Draft" && (
          <button
            onClick={submit}
            className="bg-blue-600 text-white px-4 py-2 rounded mr-3"
          >
            Submit
          </button>
        )}

        {user?.role === "FINANCE" && payout.status === "Submitted" && (
          <>
            <button
              onClick={approve}
              className="bg-green-600 text-white px-4 py-2 rounded mr-3"
            >
              Approve
            </button>

            <button
              onClick={reject}
              className="bg-red-600 text-white px-4 py-2 rounded"
            >
              Reject
            </button>
          </>
        )}
      </div>
    </>
  );
}