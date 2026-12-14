import { useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { BRAND_COPY, FRAGRANCES, formatINR } from '../data/catalog';
import { useAppStore } from '../store/useAppStore';

export function AtelierBagDrawer() {
  const bagOpen = useAppStore((s) => s.bagOpen);
  const cart = useAppStore((s) => s.cart);
  const checkoutStep = useAppStore((s) => s.checkoutStep);
  const lastOrder = useAppStore((s) => s.lastOrder);
  const complimentarySampleId = useAppStore((s) => s.complimentarySampleId);
  const setBagOpen = useAppStore((s) => s.setBagOpen);
  const updateBagQty = useAppStore((s) => s.updateBagQty);
  const removeFromBag = useAppStore((s) => s.removeFromBag);
  const setComplimentarySample = useAppStore((s) => s.setComplimentarySample);
  const setCheckoutStep = useAppStore((s) => s.setCheckoutStep);
  const completeMockCheckout = useAppStore((s) => s.completeMockCheckout);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [formError, setFormError] = useState('');

  if (!bagOpen) return null;

  const subtotal = cart.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );
  const shippingFee = subtotal >= 900 || subtotal === 0 ? 0 : 75;
  const grandTotal = subtotal + shippingFee;
  const totalCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const sampleFrag =
    FRAGRANCES.find((f) => f.id === complimentarySampleId) || FRAGRANCES[1];

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !email.trim()) {
      setFormError(
        'Please enter your full name and email address to confirm your reservation.'
      );
      return;
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 10) {
      setFormError('Please enter a valid 10-digit Indian phone number.');
      return;
    }
    setFormError('');
    completeMockCheckout(customerName, email, city || 'Guwahati, Assam');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="DU JARDIN Atelier Bag"
    >
      {/* Scrim */}
      <div
        onClick={() => setBagOpen(false)}
        className="fixed inset-0 bg-[#181412]/55 transition-opacity"
      />

      {/* Drawer Panel */}
      <div className="relative z-10 w-full max-w-md bg-[#F4EFE6] text-[#181412] h-full flex flex-col border-l border-[#181412]/15 shadow-2xl">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#181412]/12 flex items-center justify-between">
          <div>
            <p className="text-[11px] tracking-[0.18em] uppercase text-[#5C524B]">
              {BRAND_COPY.name} · Lachit Nagar, Guwahati
            </p>
            <h2 className="font-editorial text-2xl text-[#181412] tabular-nums">
              Atelier Bag ({totalCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setBagOpen(false)}
            aria-label="Close bag"
            className="w-9 h-9 flex items-center justify-center border border-[#181412]/20 hover:border-[#5A1620] hover:text-[#5A1620] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {checkoutStep === 'confirmed' && lastOrder ? (
            <div className="py-6 space-y-6">
              <div className="w-12 h-12 rounded-full bg-[#5A1620] text-[#F4EFE6] flex items-center justify-center">
                <Check className="w-6 h-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs tracking-[0.2em] uppercase text-[#5A1620] mb-1">
                  Order Confirmed · Demo Storefront
                </p>
                <h3 className="font-editorial text-3xl text-[#181412]">
                  Dhanyavaad, {lastOrder.customerName}
                </h3>
                <p className="mt-2 text-sm text-[#5C524B]">
                  Your DU JARDIN flacon reservation has been recorded for preview. No real payment was charged.
                </p>
              </div>

              <div className="p-5 bg-[#EBE3D5] border border-[#181412]/10 space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#5C524B]">Reference</span>
                  <span className="font-medium tabular-nums">
                    {lastOrder.orderRef}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C524B]">Date</span>
                  <span>{lastOrder.createdAt}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C524B]">Destination</span>
                  <span>{lastOrder.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#5C524B]">Complimentary Vial</span>
                  <span>
                    N° {sampleFrag.roman} · {sampleFrag.name}
                  </span>
                </div>
                <div className="pt-2.5 border-t border-[#181412]/12 flex justify-between font-medium">
                  <span>Total ({lastOrder.itemCount} flacons)</span>
                  <span className="tabular-nums">
                    {formatINR(lastOrder.total)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setCheckoutStep('bag');
                  setBagOpen(false);
                }}
                className="w-full py-3.5 text-xs font-medium tracking-[0.16em] uppercase bg-[#181412] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          ) : checkoutStep === 'details' ? (
            <form onSubmit={handlePlaceOrder} className="space-y-4">
              <div>
                <p className="text-xs tracking-[0.18em] uppercase text-[#5A1620] mb-1">
                  Step 2 of 2 · Pan-India Dispatch
                </p>
                <h3 className="font-editorial text-3xl text-[#181412]">
                  Delivery Details
                </h3>
              </div>

              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-[#5C524B] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Priya Baruah"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/80 border border-[#181412]/20 focus:border-[#5A1620] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-[#5C524B] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya.baruah@gmail.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/80 border border-[#181412]/20 focus:border-[#5A1620] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-[#5C524B] mb-1.5">
                  Phone Number (India)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98640 12345"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/80 border border-[#181412]/20 focus:border-[#5A1620] focus:outline-none tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs tracking-[0.12em] uppercase text-[#5C524B] mb-1.5">
                  City &amp; State
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Lachit Nagar, Guwahati, Assam"
                  className="w-full px-3.5 py-2.5 text-sm bg-white/80 border border-[#181412]/20 focus:border-[#5A1620] focus:outline-none"
                />
              </div>

              {formError && (
                <p className="text-xs text-[#C42B2B] font-medium">{formError}</p>
              )}

              <div className="pt-4 border-t border-[#181412]/12 flex justify-between text-sm font-medium">
                <span>Total Payable (incl. GST)</span>
                <span className="tabular-nums">{formatINR(grandTotal)}</span>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setCheckoutStep('bag')}
                  className="px-4 py-3 text-xs font-medium tracking-[0.14em] uppercase border border-[#181412]/25 hover:border-[#181412] transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 text-xs font-medium tracking-[0.15em] uppercase bg-[#C42B2B] text-[#F4EFE6] hover:bg-[#5A1620] transition-colors cursor-pointer"
                >
                  Confirm Mock Order
                </button>
              </div>
            </form>
          ) : cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-editorial text-3xl italic text-[#5A1620]">
                Your DU JARDIN bag is empty.
              </p>
              <p className="text-sm text-[#5C524B]">
                Select any of the ten numbered glass flacons priced from ₹500 to ₹1,000.
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {cart.map((item) => {
                const frag = FRAGRANCES.find((f) => f.id === item.fragranceId);
                if (!frag) return null;
                return (
                  <div
                    key={`${item.fragranceId}-${item.sizeMl}`}
                    className="pb-6 border-b border-[#181412]/12 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      {/* Authentic photorealistic bottle thumbnail */}
                      <div className="w-14 h-18 border border-[#181412]/12 bg-white p-1 overflow-hidden shrink-0">
                        <img
                          src={frag.visual.image}
                          alt={`${frag.name} flacon`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="text-[11px] tracking-[0.15em] uppercase text-[#5C524B]">
                          N° {frag.roman} · {item.sizeMl} ml Extrait
                        </p>
                        <h3 className="font-editorial text-xl text-[#181412]">
                          {frag.name}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#181412] tabular-nums">
                          {formatINR(item.unitPrice * item.quantity)}
                        </p>

                        <div className="mt-3 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateBagQty(item.fragranceId, item.sizeMl, -1)
                            }
                            aria-label="Decrease quantity"
                            className="w-7 h-7 flex items-center justify-center border border-[#181412]/20 hover:border-[#5A1620] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <span className="w-6 text-center text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateBagQty(item.fragranceId, item.sizeMl, 1)
                            }
                            aria-label="Increase quantity"
                            className="w-7 h-7 flex items-center justify-center border border-[#181412]/20 hover:border-[#5A1620] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromBag(item.fragranceId, item.sizeMl)}
                      aria-label={`Remove ${frag.name}`}
                      className="text-[#5C524B] hover:text-[#C42B2B] transition-colors cursor-pointer p-1"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                );
              })}

              {/* Complimentary 2 ml Discovery Sample picker */}
              <div className="pt-2">
                <label
                  htmlFor="complimentary-sample"
                  className="block text-xs tracking-[0.14em] uppercase text-[#5C524B] mb-2"
                >
                  Complimentary 2 ml Atelier Vial
                </label>
                <select
                  id="complimentary-sample"
                  value={complimentarySampleId}
                  onChange={(e) => setComplimentarySample(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#EBE3D5] border border-[#181412]/15 text-[#181412] focus:border-[#5A1620] focus:outline-none cursor-pointer"
                >
                  {FRAGRANCES.map((f) => (
                    <option key={f.id} value={f.id}>
                      N° {f.roman} — {f.name} ({f.family})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Footer Checkout Action */}
        {checkoutStep === 'bag' && cart.length > 0 && (
          <div className="px-6 py-5 border-t border-[#181412]/12 bg-[#EBE3D5]/70 space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#5C524B]">
                <span>Pan-India Courier (Free above ₹900)</span>
                <span className="tabular-nums">
                  {shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between text-base font-medium text-[#181412]">
                <span>Total (incl. GST)</span>
                <span className="tabular-nums">{formatINR(grandTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setCheckoutStep('details')}
              className="w-full py-3.5 text-xs font-medium tracking-[0.16em] uppercase bg-[#5A1620] text-[#F4EFE6] hover:bg-[#C42B2B] transition-colors cursor-pointer"
            >
              Proceed to Mock Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
