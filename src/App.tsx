import { useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedProducts from './components/FeaturedProducts';
import CheckoutForm from './components/CheckoutForm';
import { products } from './data/products';

const pesos = new Intl.NumberFormat('en-PH', {
  style: 'currency',
  currency: 'PHP',
});

function getBoxDiscount(cookieCount: number): number {
  if (cookieCount >= 10) return 30;
  if (cookieCount >= 5) return 15;
  return 0;
}

function App() {
  const bagDialog = useRef<HTMLDialogElement>(null);
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [discountInput, setDiscountInput] = useState('');
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [promoError, setPromoError] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  const bagItems = products
    .map((product) => ({ ...product, quantity: quantities[product.id] ?? 0 }))
    .filter((product) => product.quantity > 0);

  const cookieCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = bagItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const boxDiscount = getBoxDiscount(cookieCount);
  const promoDiscount =
    appliedCode === 'TINKER10' ? Math.round(subtotal * 10) / 100 : 0;

  const discount = Math.max(boxDiscount, promoDiscount);
  const discountLabel =
    promoDiscount > boxDiscount ? 'Promo discount' : 'Box discount';
  const total = subtotal - discount;

  const removeFromBag = (productId: string) => {
    setQuantities((previousQuantities) => {
      const newQuantities = { ...previousQuantities };
      delete newQuantities[productId];
      return newQuantities;
    });
  };

  const increaseQuantity = (productId: string) => {
    setQuantities((previousQuantities) => ({
      ...previousQuantities,
      [productId]: (previousQuantities[productId] ?? 0) + 1,
    }));
  };

  const decreaseQuantity = (productId: string) => {
    setQuantities((previousQuantities) => {
      const quantity = previousQuantities[productId] ?? 0;

      if (quantity <= 1) {
        return previousQuantities;
      }
      return {
        ...previousQuantities,
        [productId]: quantity - 1,
      };
    });
  };
  function openBag() {
    bagDialog.current?.showModal();
  }

  function addToBag(productId: string) {
    setIsCheckingOut(false);
    increaseQuantity(productId);
    openBag();
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="mx-auto max-w-7xl p-6">
        <Header onOpenBag={openBag} />
        <main>
          <Hero />
          <FeaturedProducts onAdd={addToBag} />
        </main>

        <dialog
          ref={bagDialog}
          aria-labelledby="bag-title"
          className="fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl bg-cream p-6 text-cocoa backdrop:bg-black/40"
        >
          <h2 id="bag-title" className="font-heading text-3xl font-bold">
            Your bag
          </h2>

          {bagItems.length > 0 ? (
            <>
              <p className="mt-2">
                {cookieCount} {cookieCount === 1 ? 'cookie' : 'cookies'} •{' '}
                {bagItems.length} {bagItems.length === 1 ? 'flavor' : 'flavors'}
              </p>
              {!isCheckingOut && (
                <ul className="mt-4 space-y-3">
                  {bagItems.map((item) => (
                    <li key={item.id} className="rounded-xl bg-white p-3">
                      <p className="font-semibold">{item.name}</p>

                      <div className="mt-1 flex flex-wrap items-center justify-between gap-x-3">
                        <div className="flex items-center">
                          <button
                            type="button"
                            aria-label={`Remove one ${item.name}`}
                            disabled={item.quantity === 1}
                            onClick={() => decreaseQuantity(item.id)}
                            className="size-11 rounded-full disabled:opacity-40"
                          >
                            −
                          </button>
                          <span className="min-w-5 text-center">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one ${item.name}`}
                            onClick={() => increaseQuantity(item.id)}
                            className="size-11 rounded-full"
                          >
                            +
                          </button>
                        </div>

                        <span>{pesos.format(item.price * item.quantity)}</span>

                        <button
                          type="button"
                          aria-label={`Remove ${item.name} from bag`}
                          onClick={() => removeFromBag(item.id)}
                          className="min-h-11 text-sm underline"
                        >
                          Remove
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              {isCheckingOut && (
                <ul className="mt-4 space-y-1">
                  {bagItems.map((item) => (
                    <li key={item.id} className="flex justify-between gap-4">
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>{pesos.format(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 border-t pt-3" aria-live="polite">
                {!isCheckingOut && (
                  <form
                    className="mt-4"
                    onSubmit={(event) => {
                      event.preventDefault();

                      const code = discountInput.trim().toUpperCase();

                      if (code !== 'TINKER10') {
                        setPromoError('That code isn’t valid.');
                        return;
                      }

                      setAppliedCode(code);
                      setPromoError('');
                    }}
                  >
                    <label
                      htmlFor="promo-code"
                      className="block text-sm font-semibold"
                    >
                      Promo code
                    </label>

                    <div className="mt-1 flex gap-2">
                      <input
                        id="promo-code"
                        value={discountInput}
                        onChange={(event) => {
                          setDiscountInput(event.target.value);
                          setPromoError('');
                        }}
                        aria-invalid={Boolean(promoError)}
                        aria-describedby={
                          promoError ? 'promo-error' : undefined
                        }
                        className="min-w-0 flex-1 rounded-xl border border-cocoa px-3"
                      />
                      <button
                        type="submit"
                        className="min-h-11 rounded-full bg-cocoa px-4 font-semibold text-cream"
                      >
                        Apply
                      </button>
                    </div>

                    {promoError && (
                      <p id="promo-error" role="alert" className="mt-2 text-sm">
                        {promoError}
                      </p>
                    )}
                  </form>
                )}

                <p className="mt-4 flex justify-between gap-4">
                  <span>Subtotal</span>
                  <span>{pesos.format(subtotal)}</span>
                </p>

                {discount > 0 && (
                  <p className="flex justify-between gap-4">
                    <span>{discountLabel}</span>
                    <span>−{pesos.format(discount)}</span>
                  </p>
                )}

                <p className="mt-2 flex justify-between gap-4 font-semibold">
                  <span>Total</span>
                  <span>{pesos.format(total)}</span>
                </p>
              </div>
              {isCheckingOut ? (
                // back button
                <>
                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="mt-4 min-h-11 font-semibold underline"
                  >
                    Back to bag
                  </button>

                  <CheckoutForm total={total} items={bagItems} />
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(true)}
                  className="mt-4 min-h-11 w-full rounded-full bg-cocoa font-semibold text-cream"
                >
                  Checkout
                </button>
              )}
            </>
          ) : (
            <p className="mt-2">Your bag is empty.</p>
          )}

          <form method="dialog" className="mt-3">
            <button type="submit" className="min-h-11 font-semibold underline">
              Keep shopping
            </button>
          </form>
        </dialog>
      </div>
    </div>
  );
}

export default App;
