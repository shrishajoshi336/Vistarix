"use client";

import { useEffect, useState } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { Button } from "@/components/ui/Button";
import { type AdminEnquiryItem, adminApi } from "@/lib/admin-api";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<AdminEnquiryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    adminApi
      .listEnquiries(1)
      .then((res) => {
        if (active) {
          setEnquiries(res.items);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleHandled = async (item: AdminEnquiryItem) => {
    setBusyId(item.id);
    const nextStatus = item.status === "new" ? "handled" : "new";
    try {
      const updated = await adminApi.updateEnquiryStatus(item.id, nextStatus);
      setEnquiries((prev) => prev.map((row) => (row.id === updated.id ? updated : row)));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <AdminShell>
      <div className="space-y-8">
        <div className="border-b border-rule pb-5">
          <p className="font-label text-xs uppercase text-ink-soft">Lead Ledger (Read-only)</p>
          <h1 className="font-display mt-1 text-3xl font-medium text-ink">Enquiries</h1>
        </div>

        {loading ? (
          <p className="text-sm text-ink-soft">Loading enquiries…</p>
        ) : enquiries.length === 0 ? (
          <div className="border border-rule bg-ivory-raised p-8 text-sm text-ink-soft">
            No consultation enquiries received yet.
          </div>
        ) : (
          <div className="overflow-x-auto border border-rule bg-ivory-raised">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-rule bg-ivory-deep">
                  <th className="font-label px-4 py-3 text-xs uppercase text-ink-soft">Date</th>
                  <th className="font-label px-4 py-3 text-xs uppercase text-ink-soft">Contact</th>
                  <th className="font-label px-4 py-3 text-xs uppercase text-ink-soft">Service</th>
                  <th className="font-label px-4 py-3 text-xs uppercase text-ink-soft">Message</th>
                  <th className="font-label px-4 py-3 text-xs uppercase text-ink-soft">Status</th>
                  <th className="font-label px-4 py-3 text-xs uppercase text-ink-soft">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-rule">
                {enquiries.map((item) => (
                  <tr key={item.id} className="align-top">
                    <td className="px-4 py-4 whitespace-nowrap text-xs text-ink-soft">
                      {new Intl.DateTimeFormat("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      }).format(new Date(item.created_at))}
                    </td>
                    <td className="px-4 py-4">
                      <p className="font-medium text-ink">{item.name}</p>
                      {item.company ? (
                        <p className="text-xs text-ink-soft">{item.company}</p>
                      ) : null}
                      <p className="mt-1 text-xs text-ink">{item.phone}</p>
                      <p className="text-xs text-ink-soft">{item.email}</p>
                    </td>
                    <td className="px-4 py-4 text-xs text-ink">
                      <p>{item.service}</p>
                      <p className="font-label mt-1 text-[0.65rem] uppercase text-ink-soft">
                        Email {item.email_sent ? "sent" : "not sent"}
                      </p>
                    </td>
                    <td className="max-w-[34ch] px-4 py-4 text-xs leading-relaxed text-ink">
                      {item.message}
                    </td>
                    <td className="px-4 py-4">
                      <span
                        className={`font-label inline-block border px-2 py-0.5 text-[0.68rem] uppercase ${
                          item.status === "handled"
                            ? "border-rule bg-ivory text-ink-soft"
                            : "border-ink bg-ink text-ivory"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      <Button
                        variant="secondary"
                        disabled={busyId === item.id}
                        onClick={() => toggleHandled(item)}
                        className="min-h-[36px] px-3 py-1 text-xs whitespace-nowrap"
                      >
                        {item.status === "new" ? "Mark as handled" : "Reopen"}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminShell>
  );
}
