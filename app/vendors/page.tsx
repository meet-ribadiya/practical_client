"use client";

import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { apiFetch } from "../../lib/api";
import { getToken } from "../../lib/auth";
import Link from "next/link";

type Vendor = {
  _id: string;
  name: string;
  upi_id?: string;
  bank_account?: string;
  ifsc?: string;
  is_active: boolean;
};

export default function Vendors() {
  const [vendors, setVendors] = useState<Vendor[]>([]);

  const load = async () => {
    try {
      const res = await apiFetch("/vendors");

      console.log("Vendor API Response:", res);

      setVendors(res.data || []);
    } catch (err: any) {
      alert(err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <>
      <Navbar />

      <div className="p-6">

        <div className="flex justify-between mb-6">
          <h2 className="text-xl font-bold">Vendors</h2>

          <Link
            href="/vendors/add"
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Add Vendor
          </Link>
        </div>

        <div className="bg-white shadow rounded p-4">

          {vendors.map((v) => (
            <div
              key={v._id}
              className="border-b py-3 flex justify-between"
            >
              <span className="font-medium">{v.name}</span>

              <span className="text-sm text-gray-500">
                {v.upi_id || v.bank_account || "-"}
              </span>
            </div>
          ))}

        </div>

      </div>
    </>
  );
}