'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { api } from '@/lib/api';
import { useAuth } from './AuthProvider';
import { useToast } from './ToastProvider';

type OrderRes = { data: { _id: string; tranId: string }; GatewayPageURL: string };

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
  const { user } = useAuth();
  const { toast } = useToast();
  const [qty, setQty] = useState(minOrderKg);
  const [phone, setPhone] = useState(user?.phone || '+8801700000003');
  const [district, setDistrict] = useState(user?.district || 'Dhaka');
  const [address, setAddress] = useState(user?.address || 'Dhanmondi, Dhaka');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auth loads asynchronously, so sync delivery defaults once the session resolves.
  useEffect(() => {
    if (!user) return;
    if (user.phone) setPhone(user.phone);
    if (user.district) setDistrict(user.district);
    if (user.address) setAddress(user.address);
  }, [user]);

  useEffect(() => {
    setQty(minOrderKg);
  }, [minOrderKg, batchId]);

  const safeQty = Number.isFinite(qty) ? qty : 0;

  const summary = useMemo(() => {
    const subtotal = safeQty * pricePerKg;
    const total = subtotal + (safeQty > 0 ? deliveryCharge : 0);
    return { subtotal, total };
  }, [safeQty, pricePerKg, deliveryCharge]);

  const invalid = !Number.isInteger(safeQty) || safeQty < minOrderKg || safeQty > availableKg;

  if (!user) {
    return (
      <div className="rounded-3xl border border-[#d9dccf] bg-white p-6 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">Pre-order Now</p>
        <h2 className="mt-2 text-2xl font-bold text-[#18210f]">Login to reserve</h2>
        <p className="mt-3 leading-7 text-[#4b5a43]">
          Sign in as a buyer to pre-order this harvest and pay securely with SSLCommerz.
        </p>
        <Link href={`/login?next=/batches/${batchId}`} className="mt-5 inline-block rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white hover:brightness-110">
          Login / Register
        </Link>
      </div>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post<OrderRes>('/api/orders', {
        batchId,
        buyerName: user.name,
        buyerPhone: phone,
        deliveryDistrict: district,
        deliveryAddress: address,
        quantityKg: safeQty,
      });
      toast('Order created! Redirecting to SSLCommerz...', 'success');
      window.location.assign(res.GatewayPageURL);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to place order';
      setError(msg);
      toast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-3xl border border-[#d9dccf] bg-white p-6 shadow-sm">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#8a5a00]">Pre-order Now</p>
      <h2 className="mt-2 text-2xl font-bold text-[#18210f]">Reserve this harvest</h2>
      <p className="mt-2 text-sm leading-6 text-[#4b5a43]">
        Your quantity and total are verified on the server. Payment is handled by SSLCommerz sandbox.
      </p>

      <div className="mt-6 space-y-4">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Name</span>
          <input readOnly value={user.name} className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Email</span>
          <input readOnly value={user.email} className="w-full rounded-xl border border-[#e7e2d5] bg-[#faf7f0] px-4 py-3 text-[#6a7563]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Phone</span>
          <input required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+8801..." className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Delivery District</span>
          <select value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]">
            {['Dhaka', 'Rajshahi', 'Chattogram', 'Khulna', 'Sylhet', 'Dinajpur', 'Pabna', 'Satkhira', 'Jessore', 'Bogra', 'Cumilla', 'Mymensingh'].map((d) => <option key={d}>{d}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Delivery Address</span>
          <textarea required rows={3} value={address} onChange={(e) => setAddress(e.target.value)} placeholder="House, road, area..." className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-[#18210f]">Quantity (kg)</span>
          <input type="number" min={minOrderKg} max={availableKg} step={1} value={qty} onChange={(e) => setQty(Number(e.target.value))} className="w-full rounded-xl border border-[#d9dccf] px-4 py-3 outline-none focus:border-[#0C3020]" />
          <span className="mt-2 block text-xs text-[#6a7563]">Min {minOrderKg} kg - Max {availableKg} kg (whole number)</span>
        </label>

        <div className="rounded-2xl bg-[#faf7f0] p-4 text-sm text-[#18210f]">
          <div className="flex items-center justify-between"><span>Price</span><span>BDT {pricePerKg} / kg</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Quantity</span><span>{safeQty || 0} kg</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Subtotal</span><span>BDT {summary.subtotal}</span></div>
          <div className="mt-2 flex items-center justify-between"><span>Delivery charge</span><span>BDT {deliveryCharge}</span></div>
          <div className="mt-3 flex items-center justify-between border-t border-[#e7e2d5] pt-3 text-base font-bold"><span>Total</span><span className="text-[#0C3020]">BDT {summary.total}</span></div>
        </div>

        {invalid && <p className="text-sm text-[#b45309]">Enter a whole number between {minOrderKg} and {availableKg} kg.</p>}
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}

        <button type="submit" disabled={invalid || loading} className="w-full rounded-xl bg-[#D0840A] px-5 py-3 font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50">
          {loading ? 'Redirecting to SSLCommerz...' : 'Pay Now with SSLCommerz'}
        </button>
        <p className="text-xs text-[#6a7563]">
          After successful payment, the server validates the SSLCommerz transaction and atomically reserves your kg so the batch can never be oversold.
        </p>
      </div>
    </form>
  );
}
