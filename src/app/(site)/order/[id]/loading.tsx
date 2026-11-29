/**
 * Shown at once while the order is looked up (and, straight after payment, while the payment
 * is confirmed with Cashfree). Without it the customer stares at a blank tab for those seconds.
 */
export default function OrderLoading() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-brand border-t-transparent" />
      <p className="mt-5 font-serif text-2xl font-semibold text-brand">Opening your order…</p>
      <p className="mt-2 text-sm text-stone-600">If you have just paid, we are confirming your payment. This takes a few seconds.</p>
    </div>
  );
}
