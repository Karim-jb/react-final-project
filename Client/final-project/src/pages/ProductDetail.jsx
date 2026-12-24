import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API = 'https://node-base-22410036.wasmer.app/store';

export default function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadProduct() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API + '/products');

      if (!response.ok) {
        setError('Server returned an error while loading product.');
        setLoading(false);
        return;
      }

      const data = await response.json();
      let foundProduct = null;

      if (Array.isArray(data)) {
        for (let i = 0; i < data.length; i++) {
          if (String(data[i].id) === String(id)) {
            foundProduct = data[i];
            break;
          }
        }
      }

      setProduct(foundProduct);
    } catch (err) {
      setError('Could not reach the server on localhost:5000.');
    }

    setLoading(false);
  }

  useEffect(() => {
    loadProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
        <div className="mx-auto max-w-4xl">
          <p className="text-sm text-zinc-500">Loading product...</p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
          <Link to="/products" className="mt-5 inline-block text-sm text-yellow-400 hover:text-yellow-300">
            ← Back to Products
          </Link>
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-zinc-950 px-6 py-10 text-zinc-100">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-6 py-12 text-center">
            <p className="text-base font-medium text-zinc-200">Product not found</p>
            <p className="mt-2 text-sm text-zinc-500">
              The product you are looking for does not exist.
            </p>
            <Link
              to="/products"
              className="mt-5 inline-flex h-9 items-center justify-center rounded-md bg-yellow-400 px-4 text-sm font-semibold text-zinc-950 hover:bg-yellow-300"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const stock = Number(product.stock);

  let badgeText = stock + ' in stock';
  let badgeClass = 'bg-zinc-800 text-zinc-300 border-zinc-700';

  if (stock <= 0) {
    badgeText = 'Out of stock';
    badgeClass = 'bg-red-500/10 text-red-400 border-red-500/30';
  } else if (stock <= 5) {
    badgeText = 'Only ' + stock + ' left';
    badgeClass = 'bg-yellow-400/10 text-yellow-400 border-yellow-400/30';
  }

  let priceText = '$0.00';
  if (product.price !== undefined && product.price !== null) {
    priceText = '$' + Number(product.price).toFixed(2);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-zinc-950 text-zinc-100">

      <div className="pointer-events-none absolute left-1/2 top-16 h-56 w-[480px] -translate-x-1/2 rounded-full bg-yellow-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-6 py-8">

        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-yellow-400"
        >
          ← Back to Products
        </Link>

        <div className="mt-5 grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 md:grid-cols-2">

          <div className="relative bg-zinc-950">
            {product.image ? (
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover md:h-full"
              />
            ) : (
              <div className="flex h-72 w-full items-center justify-center text-sm text-zinc-600 md:h-full">
                No Image
              </div>
            )}

            <span className={`absolute left-3 top-3 inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium backdrop-blur-sm ${badgeClass}`}>
              {badgeText}
            </span>
          </div>

          <div className="flex flex-col justify-between p-6">

            <div>
              <div className="flex items-center gap-2">
                <span className="h-3.5 w-1 rounded-full bg-yellow-400" />
                <p className="text-[11px] font-medium uppercase tracking-widest text-yellow-400">
                  Product Details
                </p>
              </div>

              <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100">
                {product.name}
              </h1>

              <div className="mt-4">
                <span className="inline-block rounded-md border border-yellow-400/30 bg-yellow-400/10 px-3 py-1.5 text-xl font-semibold text-yellow-400">
                  {priceText}
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                {product.description ? product.description : 'No description provided for this product.'}
              </p>
            </div>

            <div className="mt-6 border-t border-zinc-800 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-zinc-500">Product ID</span>
                <span className="font-mono text-zinc-300">#{product.id}</span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="text-zinc-500">Availability</span>
                <span className="text-zinc-300">{stock} in stock</span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </main>
  );
}