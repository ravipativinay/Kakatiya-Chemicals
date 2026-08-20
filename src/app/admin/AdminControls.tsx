"use client";

import { useState } from "react";

type Props = {
  q: string;
  status: string;
  page: number;
  totalPages: number;
  buyersCount: number;
  sellersCount: number;
};

export default function AdminControls({ q, status, page, totalPages, buyersCount, sellersCount }: Props) {
  const [loadingType, setLoadingType] = useState<string | null>(null);
  const [jump, setJump] = useState(String(page));

  const downloadCsv = async (type: "buyers" | "sellers") => {
    try {
      setLoadingType(type);
      const url = `/api/admin/export?type=${type}&q=${encodeURIComponent(q)}&status=${encodeURIComponent(status)}`;
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const filename = res.headers.get("Content-Disposition")?.split('filename=')[1]?.replace(/\"/g, '') || `${type}.csv`;
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(href);
    } catch (e: any) {
      alert(e?.message || String(e));
    } finally {
      setLoadingType(null);
    }
  };

  const submitJump = (e: React.FormEvent) => {
    e.preventDefault();
    const p = Math.max(1, Math.min(Number(jump) || 1, totalPages));
    const params = new URLSearchParams(window.location.search);
    params.set("page", String(p));
    window.location.search = params.toString();
  };

  return (
    <div className="flex items-center gap-4">
      <div className="flex gap-2">
        <button onClick={() => downloadCsv("buyers")} className="btn-primary" disabled={!!loadingType}>{loadingType === 'buyers' ? 'Exporting...' : 'Export Buyers'}</button>
        <button onClick={() => downloadCsv("sellers")} className="btn-primary" disabled={!!loadingType}>{loadingType === 'sellers' ? 'Exporting...' : 'Export Sellers'}</button>
      </div>

      <div className="text-sm text-slate-600">Buyers: <span className="font-medium">{buyersCount}</span> — Sellers: <span className="font-medium">{sellersCount}</span></div>

      <form onSubmit={submitJump} className="flex items-center gap-2">
        <label className="text-sm text-slate-600">Jump to</label>
        <input className="form-input w-20" value={jump} onChange={(e) => setJump(e.target.value)} />
        <button type="submit" className="btn">Go</button>
      </form>
    </div>
  );
}
