'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

type OrderRes = { data: { _id: string; tranId: string } };
type PayRes = { data?: unknown; redirect?: string };

export default function PreOrderForm({
  batchId,
  pricePerKg,
  minOrderKg,
  availableKg,
  deliveryCharge,
}: {
  batchId: string;
  pricePerKg: number;
  minOrderKg: number;
  availableKg: number;
  deliveryCharge: number;
}) {
  const router = useRouter();
  const [qty, setQty] = useState(minOrderKg);
  const [phone, setPhone] = useState('+8801700000003');
  const [district, setDistrict] = useState('Dhaka');
  const [address, setAddress] = useState('Dhanmondi, Dhaka');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const safeQty = Number.isFinite(qty) ? qty : 0;

  const summary = useMemo(() => {
    const subtotal = safeQty * pricePerKg;
    const total = subtotal + (safeQty > 0 ? deliveryCharge : 0);
    return { subtotal, total };
  }, [safeQty, pricePerKg, deliveryCharge]);

  const invalid = !Number.isInteger(safeQty) || safeQty < minOrderKg || safeQty > availableKg;

  const submit = async (payAction: 'success' | 'fail' | 'cancel') => {
    setError('');
    setLoading(true);
    try {
      const orderRes = await api.post<OrderRes>('/api/orders', {
        batch: batchId,
        buyerName: 'Demo Buyer',
        buyerEmail: 'buyer@krishihaat.com',
        phone,
        district,
        address,
        quantityKg: safeQty,
      });
      const order = orderRes.data;
      const payRes = await api.post<PayRes>(`/api/payments/mock/${order._id}`, { action: payAction });
      const redirect = payRes.redirect || (payAction === 'success'
        ? `/payment/success?orderId=${order._id}&tranId=${order.tranId}`
        : payAction === 'fail' ? `/payment/fail?orderId=${order._id}` : `/payment/cancel?orderId=${order._id}`);
      router.push(redirect);
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="rounded-3xl border border-[#d9dccf] bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">Pre-order Now</p>
      <h2 className="mt-2 text-2xl font-bold text-[#18210f]">Reserve this harvest</h2>
      <p className="mt-2 text-sm leading-6 text-[#4b5a43]">
        Demo mode (login skipped): order is placed as Demo Buyer and payment is simulated.
      </p>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Name (demo account)</span>
          <input readOnly value="Demo Buyer" className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Email (demo account)</span>
          <input readOnly value="buyer@krishihaat.com" className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Phone</span>
          <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+8801..." className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Delivery District</span>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
            <option>Dhaka</option><option>Rajshahi</option><option>Chattogram</option><option>Khulna</option><option>Sylhet</option><option>Dinajpur</option><option>Pabna</option><option>Satkhira</option><option>Jessore</option><option>Bogra</option>
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Delivery Address</span>
          <textarea rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, road, area..." className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Quantity (kg)</span>
          <input type="number" min={minOrderKg} max={availableKg} step={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
          <span className="mt-2 block text-xs text-[#6a7563]">Min {minOrderKg} kg · Max {availableKg} kg (whole number)</span>
        </label>

        <div className="rounded-2xl bg-[#faf7f0] p-4 text-sm text-[#18210f]">
          <div className="flex items-center justify-between"><span>Price</span><span>BDT {pricePerKg} / kg</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Quantity</span><span>{safeQty || 0} kg</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Subtotal</span><span>BDT {summary.subtotal}</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Delivery charge</span><span>BDT {deliveryCharge}</span></div>
          <div className="mt-3 flex items-center justify-between border-t border-[#e7e2d5] pt-3 text-base font-bold"><span>Total</span><span className="text-[#0C3020]">BDT {summary.total}</span></div>
        </div>

        {invalid && <p className="text-sm text-[#b45309]">Enter a whole number between {minOrderKg} and {availableKg} kg.</p>}
        {error && <p className="text-sm text-red-700">{error}</p>}

        <button type="button" disabled={invalid || loading} onClick={() => submit('success')} className="w-full rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? 'Processing...' : 'Pay Now (Mock Success)'}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" disabled={invalid || loading} onClick={() => submit('fail')} className="rounded-xl border border-[#e7c9c9] px-4 py-3 text-sm font-semibold text-[#9a2c2c] disabled:opacity-50">Simulate Fail</button>
          <button type="button" disabled={invalid || loading} onClick={() => submit('cancel')} className="rounded-xl border border-[#ecd9a8] px-4 py-3 text-sm font-semibold text-[#8a5a00] disabled:opacity-50">Simulate Cancel</button>
        </div>
        <p className="text-xs text-[#6a7563]">Server calculates total and creates a pending order, then mock payment confirms/fails it (SSLCommerz can be plugged in later).</p>
      </div>
    </div>
  );
}
