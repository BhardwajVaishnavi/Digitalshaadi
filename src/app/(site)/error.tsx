'use client';

import { useEffect } from 'react';

/** Shown when a page fails unexpectedly. Details go to the server log, not to the customer. */
export default function PageError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="font-serif text-4xl font-semibold text-brand">Something went wrong</h1>
      <p className="mt-3 text-stone-600">
        This is on our side, not yours. Nothing you entered or paid for is lost. Please try again in a moment.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" className="btn-primary" onClick={reset}>Try again</button>
        <a href="/legal/contact" className="btn-outline">Contact us</a>
      </div>
      {error.digest && <p className="mt-6 text-xs text-stone-400">Reference: {error.digest}</p>}
    </div>
  );
}
