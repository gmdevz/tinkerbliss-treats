import { useState } from 'react';
import paymentQR from '../assets/payment-qr.jpg';

function CheckoutForm({
  total,
  items,
}: {
  total: number;
  items: { name: string; quantity: number }[];
}) {
  const [name, setName] = useState('');
  const [number, setNumber] = useState('');
  const [hasPaid, setHasPaid] = useState(false);

  const orderText = items
    .map((item) => `${item.quantity} x ${item.name}`)
    .join(', ');

  if (hasPaid) {
    return (
      <div className="mt-4">
        <p>
          Thank you, {name}! One last step: send us a screenshot of your
          receipt.
        </p>
        <p className="mt-2">Your order: {orderText}</p>
        <a
          href="https://m.me/61591301081939"
          target="_blank"
          rel="noreferrer"
          className="mt-4 flex min-h-11 items-center justify-center rounded-full bg-cocoa font-semibold text-cream"
        >
          Send receipt on Messenger
        </a>
      </div>
    );
  }

  return (
    <form
      className="mt-4 border-t pt-3"
      onSubmit={async (event) => {
        event.preventDefault();

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: '9683f60f-8b8d-4bf0-a8dd-007d71acc19b',
            subject: 'New TinkerBliss order',
            name: name,
            phone: number,
            order: orderText,
            total: total.toFixed(2),
            payment: 'To be verified',
          }),
        });

        if (response.ok) {
          setHasPaid(true);
        } else {
          alert('Order not sent. Please message us on Messenger.');
        }
      }}
    >
      <p className="font-semibold">Scan to pay</p>
      <p>Amount: ₱{total.toFixed(2)}</p>
      <img
        src={paymentQR}
        alt="QR code for payment"
        className="mx-auto mt-2 w-full max-w-60"
      />
      <p className="mt-2 text-center text-sm">
        Screenshot this QR, then upload it in your GCash or bank app.
      </p>
      <label
        htmlFor="customer-name"
        className="mt-4 block text-sm font-semibold"
      >
        Your name
      </label>
      <input
        id="customer-name"
        required
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-xl border border-cocoa px-3"
      />
      <label
        htmlFor="customer-number"
        className="mt-4 block text-sm font-semibold"
      >
        Your number
      </label>
      <input
        id="customer-number"
        type="tel"
        required
        value={number}
        onChange={(event) => setNumber(event.target.value)}
        className="mt-1 min-h-11 w-full rounded-xl border border-cocoa px-3"
      />
      <button
        type="submit"
        className="mt-4 min-h-11 w-full rounded-full bg-cocoa font-semibold text-cream"
      >
        I've paid, place my order
      </button>
    </form>
  );
}

export default CheckoutForm;
