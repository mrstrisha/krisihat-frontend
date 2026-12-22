'use client';

import { useMemo, useState } from 'react';

export default function PreOrderForm({
  pricePerKg,
  minOrderKg,
  availableKg,
  deliveryCharge,
}: {
  pricePerKg: number;
  minOrderKg: number;
  availableKg: number;
  deliveryCharge: number;
}) {
  const [qty, setQty] = useState(minOrderKg);
  const safeQty = Number.isFinite(qty) ? qty : 0;

  const summary = useMemo(() => {
    const subtotal = safeQty * pricePerKg;
    const total = subtotal + (safeQty > 0 ? deliveryCharge : 0);
    return { subtotal, total };
  }, [safeQty, pricePerKg, deliveryCharge]);

  const invalid =
    !Number.isInteger(safeQty) || safeQty < minOrderKg || safeQty > availableKg;

  return (
    <div className="rounded-3xl border border-[#d9dccf] bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">Pre-order Now</p>
      <h2 className="mt-2 text-2xl font-bold text-[#18210f]">Reserve this harvest</h2>
      <p className="mt-2 text-sm leading-6 text-[#4b5a43]">
        Only buyers can place orders. Payment will be handled securely with SSLCommerz (server integration later).
      </p>

      <form className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Name (from account)</span>
          <input readOnly value="Demo Buyer" className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Email (from account)</span>
          <input readOnly value="buyer@krishihaat.com" className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Phone</span>
          <input placeholder="+8801..." className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Delivery District</span>
          <select className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
            <option>Dhaka</option><option>Rajshahi</option><option>Chattogram</option><option>Khulna</option><option>Sylhet</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Delivery Address</span>
          <textarea rows={3} placeholder="House, road, area..." className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Quantity (kg)</span>
          <input
            type="number"
            min={minOrderKg}
            max={availableKg}
            step={1}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]"
          />
          <span className="mt-2 block text-xs text-[#6a7563]">Min {minOrderKg} kg · Max {availableKg} kg (whole number)</span>
        </label>

        <div className="rounded-2xl bg-[#faf7f0] p-4 text-sm text-[#18210f]">
          <div className="flex items-center justify-between"><span>Price</span><span>BDT {pricePerKg} / kg</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Quantity</span><span>{safeQty || 0} kg</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Subtotal</span><span>BDT {summary.subtotal}</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Delivery charge</span><span>BDT {deliveryCharge}</span></div>
          <div className="mt-3 flex items-center justify-between border-t border-[#e7e2d5] pt-3 text-base font-bold">
            <span>Total</span><span className="text-[#0C3020]">BDT {summary.total}</span>
          </div>
        </div>

        {invalid && (
          <p className="text-sm text-[#b45309]">Enter a whole number between {minOrderKg} and {availableKg} kg.</p>
        )}

        <button
          type="button"
          disabled={invalid}
          className="w-full rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Proceed to Payment (UI only)
        </button>
        <p className="text-xs text-[#6a7563]">On submit, server will calculate total, create a pending order, and start SSLCommerz payment.</p>
      </form>
    </div>
  );
}
