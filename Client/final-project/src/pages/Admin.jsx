import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Package,
  Users,
  AlertTriangle,
  Layers,
  Shield,
} from 'lucide-react';

const API = 'https://node-base-22410036.wasmer.app/store';

export default function Admin() {

  const user = JSON.parse(localStorage.getItem('user'));
  if (!user || user.role !== 'admin') {
    return <Navigate to="/register" replace />;
  }


  const [tab, setTab] = useState('all');


  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  
  const [productModal, setProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productImage, setProductImage] = useState('');
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [productStock, setProductStock] = useState('');

  const [customerModal, setCustomerModal] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerRole, setCustomerRole] = useState('user');

  const [deleteTarget, setDeleteTarget] = useState(null);

  async function loadProducts() {
    try {
      const response = await fetch(API + '/products');
      const data = await response.json();
      if (Array.isArray(data)) {
        setProducts(data);
      } else {
        setProducts([]);
      }
    } catch (err) {
      setError('Could not load products from localhost:5000');
    }
  }

  async function loadCustomers() {
    try {
      const response = await fetch(API + '/customers');
      const data = await response.json();
      if (Array.isArray(data)) {
        setCustomers(data);
      } else {
        setCustomers([]);
      }
    } catch (err) {
      setError('Could not load customers from localhost:5000');
    }
  }

  async function loadAll() {
    setLoading(true);
    setError('');
    await loadProducts();
    await loadCustomers();
    setLoading(false);
  }

  useEffect(() => {
    loadAll();
  }, []);

  let totalProducts = products.length;
  let totalStock = 0;
  let lowStock = 0;

  for (let i = 0; i < products.length; i++) {
    let stockNumber = Number(products[i].stock);
    if (isNaN(stockNumber)) {
      stockNumber = 0;
    }
    totalStock = totalStock + stockNumber;
    if (stockNumber <= 5) {
      lowStock = lowStock + 1;
    }
  }

  let totalCustomers = customers.length;
  let totalAdmins = 0;

  for (let i = 0; i < customers.length; i++) {
    if (customers[i].role === 'admin') {
      totalAdmins = totalAdmins + 1;
    }
  }

  function openAddProduct() {
    setEditingProduct(null);
    setProductImage('');
    setProductName('');
    setProductDescription('');
    setProductPrice('');
    setProductStock('');
    setProductModal(true);
  }

  function openEditProduct(product) {
    setEditingProduct(product);

    if (product.image) {
      setProductImage(product.image);
    } else {
      setProductImage('');
    }

    if (product.name) {
      setProductName(product.name);
    } else {
      setProductName('');
    }

    if (product.description) {
      setProductDescription(product.description);
    } else {
      setProductDescription('');
    }

    if (product.price !== undefined && product.price !== null) {
      setProductPrice(product.price);
    } else {
      setProductPrice('');
    }

    if (product.stock !== undefined && product.stock !== null) {
      setProductStock(product.stock);
    } else {
      setProductStock('');
    }

    setProductModal(true);
  }

  async function saveProduct(event) {
    event.preventDefault();

    const body = {
      image: productImage,
      name: productName,
      description: productDescription,
      price: productPrice,
      stock: productStock,
    };

    let url = API + '/products';
    let method = 'POST';

    if (editingProduct) {
      url = API + '/products/' + editingProduct.id;
      method = 'PUT';
    }

    const response = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      setProductModal(false);
      loadAll();
    } else {
      const data = await response.json();
      let message = 'Failed to save product';
      if (data.message) message = data.message;
      if (data.error) message = data.error;
      alert(message);
    }
  }

  function openEditCustomer(customer) {
    setEditingCustomer(customer);

    if (customer.name) {
      setCustomerName(customer.name);
    } else {
      setCustomerName('');
    }

    if (customer.email) {
      setCustomerEmail(customer.email);
    } else {
      setCustomerEmail('');
    }

    if (customer.phone) {
      setCustomerPhone(customer.phone);
    } else {
      setCustomerPhone('');
    }

    if (customer.role) {
      setCustomerRole(customer.role);
    } else {
      setCustomerRole('user');
    }

    setCustomerModal(true);
  }

  async function saveCustomer(event) {
    event.preventDefault();

    const body = {
      name: customerName,
      email: customerEmail,
      phone: customerPhone,
      role: customerRole,
    };

    const url = API + '/customers/' + editingCustomer.id;

    const response = await fetch(url, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      setCustomerModal(false);
      loadAll();
    } else {
      const data = await response.json();
      let message = 'Failed to update customer';
      if (data.message) message = data.message;
      if (data.error) message = data.error;
      alert(message);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) {
      return;
    }

    let url = '';
    if (deleteTarget.type === 'product') {
      url = API + '/products/' + deleteTarget.id;
    } else {
      url = API + '/customers/' + deleteTarget.id;
    }

    const response = await fetch(url, { method: 'DELETE' });

    if (response.ok) {
      setDeleteTarget(null);
      loadAll();
    } else {
      const data = await response.json();
      let message = 'Failed to delete';
      if (data.message) message = data.message;
      if (data.error) message = data.error;
      alert(message);
    }
  }

  function getStockBadgeClass(stock) {
    const number = Number(stock);
    if (number <= 0) {
      return 'bg-red-500/10 text-red-400 border-red-500/30';
    }
    if (number <= 5) {
      return 'bg-yellow-400/10 text-yellow-400 border-yellow-400/30';
    }
    return 'bg-zinc-800 text-zinc-300 border-zinc-700';
  }

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto max-w-7xl px-6 py-10">

        <div className="flex flex-col justify-between gap-4 border-b border-zinc-800 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-yellow-400">
              Control Center
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-zinc-400">
              Manage products and customers in one place.
            </p>
          </div>

          <button
            onClick={loadAll}
            className="h-9 self-start rounded-md border border-zinc-700 px-4 text-sm text-zinc-300 hover:border-yellow-400 hover:text-yellow-400"
          >
            Refresh Data
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-5">
          <StatCard label="Products" value={totalProducts} icon={<Package className="h-4 w-4" />} />
          <StatCard label="Total Stock" value={totalStock} icon={<Layers className="h-4 w-4" />} />
          <StatCard label="Low Stock" value={lowStock} icon={<AlertTriangle className="h-4 w-4" />} accent />
          <StatCard label="Customers" value={totalCustomers} icon={<Users className="h-4 w-4" />} />
          <StatCard label="Admins" value={totalAdmins} icon={<Shield className="h-4 w-4" />} />
        </div>

        <div className="mt-10 flex items-center gap-1 border-b border-zinc-800">
          <button
            onClick={() => setTab('all')}
            className={
              tab === 'all'
                ? 'border-b-2 border-yellow-400 px-4 py-3 text-sm font-medium text-yellow-400'
                : 'border-b-2 border-transparent px-4 py-3 text-sm font-medium text-zinc-400 hover:text-zinc-200'
            }
          >
            Overview
          </button>
          <button
            onClick={() => setTab('products')}
            className={
              tab === 'products'
                ? 'border-b-2 border-yellow-400 px-4 py-3 text-sm font-medium text-yellow-400'
                : 'border-b-2 border-transparent px-4 py-3 text-sm font-medium text-zinc-400 hover:text-zinc-200'
            }
          >
            Products
          </button>
          <button
            onClick={() => setTab('customers')}
            className={
              tab === 'customers'
                ? 'border-b-2 border-yellow-400 px-4 py-3 text-sm font-medium text-yellow-400'
                : 'border-b-2 border-transparent px-4 py-3 text-sm font-medium text-zinc-400 hover:text-zinc-200'
            }
          >
            Customers
          </button>
        </div>

        {error && (
          <div className="mt-6 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-10 text-sm text-zinc-500">Loading dashboard...</div>
        ) : (
          <div className="mt-8 space-y-12">

            {/* PRODUCTS SECTION */}
            {(tab === 'all' || tab === 'products') && (
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-zinc-100">Products</h2>
                  <button
                    onClick={openAddProduct}
                    className="inline-flex h-9 items-center gap-2 rounded-md bg-yellow-400 px-4 text-sm font-semibold text-zinc-950 hover:bg-yellow-300"
                  >
                    <Plus className="h-4 w-4" />
                    Add Product
                  </button>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-zinc-800 bg-zinc-950 text-xs uppercase tracking-wider text-zinc-500">
                      <tr>
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Image</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Stock</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                      {products.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-4 py-10 text-center text-zinc-500">
                            No products yet. Click "Add Product".
                          </td>
                        </tr>
                      ) : (
                        products.map(function (product) {
                          return (
                            <tr key={product.id} className="transition-colors hover:bg-zinc-800/40">
                              <td className="px-4 py-3 font-mono text-xs text-zinc-500">#{product.id}</td>
                              <td className="px-4 py-3">
                                {product.image ? (
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-10 w-10 rounded-md border border-zinc-800 object-cover"
                                  />
                                ) : (
                                  <div className="flex h-10 w-10 items-center justify-center rounded-md border border-zinc-800 bg-zinc-950 text-xs text-zinc-600">
                                    —
                                  </div>
                                )}
                              </td>
                              <td className="px-4 py-3 font-medium text-zinc-100">
                                {product.name}
                                {product.description && (
                                  <p className="max-w-xs truncate text-xs font-normal text-zinc-500">
                                    {product.description}
                                  </p>
                                )}
                              </td>
                              <td className="px-4 py-3 text-zinc-300">${product.price}</td>
                              <td className="px-4 py-3">
                                <span
                                  className={`inline-flex rounded-full border px-2 py-0.5 text-xs font-medium ${getStockBadgeClass(product.stock)}`}
                                >
                                  {product.stock} in stock
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => openEditProduct(product)}
                                    className="rounded-md border border-zinc-700 p-1.5 text-zinc-400 hover:border-yellow-400 hover:text-yellow-400"
                                    title="Edit"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    onClick={() => setDeleteTarget({ type: 'product', id: product.id, name: product.name })}
                                    className="rounded-md border border-zinc-700 p-1.5 text-zinc-400 hover:border-red-500 hover:text-red-400"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* CUSTOMERS SECTION */}
            {(tab === 'all' || tab === 'customers') && (
              <section>
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-zinc-100">Customers</h2>
                  <span className="text-xs text-zinc-500">
                    Edit or delete customers — no signup here
                  </span>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-zinc-800 bg-zinc-950 text-xs uppercase tracking-wider text-zinc-500">
                      <tr>
                        <th className="px-4 py-3">ID</th>
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Phone</th>
                        <th className="px-4 py-3">Role</th>
                        <th className="px-4 py-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-800">
                      {customers.length === 0 ? (
                        <tr>
                          <td colSpan="6" className="px-4 py-10 text-center text-zinc-500">
                            No customers found.
                          </td>
                        </tr>
                      ) : (
                        customers.map(function (customer) {
                          let roleClass = 'inline-flex rounded-full border border-zinc-700 bg-zinc-800 px-2 py-0.5 text-xs font-medium text-zinc-400';
                          if (customer.role === 'admin') {
                            roleClass = 'inline-flex rounded-full border border-yellow-400/30 bg-yellow-400/10 px-2 py-0.5 text-xs font-medium text-yellow-400';
                          }

                          return (
                            <tr key={customer.id} className="transition-colors hover:bg-zinc-800/40">
                              <td className="px-4 py-3 font-mono text-xs text-zinc-500">#{customer.id}</td>
                              <td className="px-4 py-3 font-medium text-zinc-100">{customer.name}</td>
                              <td className="px-4 py-3 text-zinc-300">{customer.email}</td>
                              <td className="px-4 py-3 text-zinc-400">{customer.phone ? customer.phone : '—'}</td>
                              <td className="px-4 py-3">
                                <span className={roleClass}>{customer.role}</span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex justify-end gap-2">
                                  <button
                                    onClick={() => openEditCustomer(customer)}
                                    className="rounded-md border border-zinc-700 p-1.5 text-zinc-400 hover:border-yellow-400 hover:text-yellow-400"
                                    title="Edit"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    onClick={() => setDeleteTarget({ type: 'customer', id: customer.id, name: customer.name })}
                                    className="rounded-md border border-zinc-700 p-1.5 text-zinc-400 hover:border-red-500 hover:text-red-400"
                                    title="Delete"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })
                      )}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

          </div>
        )}
      </div>

  
      {productModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-zinc-100">
                {editingProduct ? 'Edit Product' : 'Add Product'}
              </h3>
              <button
                onClick={() => setProductModal(false)}
                className="text-zinc-500 hover:text-zinc-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={saveProduct} className="flex flex-col gap-4">
              <Field label="Image URL">
                <input
                  type="text"
                  value={productImage}
                  onChange={(e) => setProductImage(e.target.value)}
                  placeholder="https://..."
                  className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                />
              </Field>

              <Field label="Name *">
                <input
                  type="text"
                  required
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  placeholder="Product name"
                  className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                />
              </Field>

              <Field label="Description">
                <textarea
                  rows="2"
                  value={productDescription}
                  onChange={(e) => setProductDescription(e.target.value)}
                  placeholder="Optional description"
                  className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Price *">
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={productPrice}
                    onChange={(e) => setProductPrice(e.target.value)}
                    placeholder="0.00"
                    className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                  />
                </Field>
                <Field label="Stock">
                  <input
                    type="number"
                    value={productStock}
                    onChange={(e) => setProductStock(e.target.value)}
                    placeholder="0"
                    className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                  />
                </Field>
              </div>

              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModal(false)}
                  className="h-9 rounded-md border border-zinc-700 px-4 text-sm text-zinc-300 hover:border-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 rounded-md bg-yellow-400 px-4 text-sm font-semibold text-zinc-950 hover:bg-yellow-300"
                >
                  {editingProduct ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {customerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-zinc-100">Edit Customer</h3>
              <button
                onClick={() => setCustomerModal(false)}
                className="text-zinc-500 hover:text-zinc-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={saveCustomer} className="flex flex-col gap-4">
              <Field label="Name *">
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                />
              </Field>

              <Field label="Email *">
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                />
              </Field>

              <Field label="Phone">
                <input
                  type="text"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                />
              </Field>

              <Field label="Role">
                <select
                  value={customerRole}
                  onChange={(e) => setCustomerRole(e.target.value)}
                  className="h-10 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 text-sm text-zinc-100 outline-none focus:border-yellow-400"
                >
                  <option value="user">user</option>
                  <option value="admin">admin</option>
                </select>
              </Field>

              <div className="mt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setCustomerModal(false)}
                  className="h-9 rounded-md border border-zinc-700 px-4 text-sm text-zinc-300 hover:border-zinc-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 rounded-md bg-yellow-400 px-4 text-sm font-semibold text-zinc-950 hover:bg-yellow-300"
                >
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-sm rounded-xl border border-zinc-800 bg-zinc-900 p-6">
            <h3 className="text-lg font-semibold text-zinc-100">Confirm Delete</h3>
            <p className="mt-2 text-sm text-zinc-400">
              Are you sure you want to delete{' '}
              <span className="font-medium text-zinc-100">{deleteTarget.name}</span>?
              This cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setDeleteTarget(null)}
                className="h-9 rounded-md border border-zinc-700 px-4 text-sm text-zinc-300 hover:border-zinc-500"
              >
                Cancel
              </button>
              <button
                onClick={confirmDelete}
                className="h-9 rounded-md bg-red-500 px-4 text-sm font-semibold text-white hover:bg-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function StatCard({ label, value, icon, accent }) {
  let boxClass = 'rounded-xl border border-zinc-800 bg-zinc-900 p-4';
  let iconClass = 'text-zinc-500';

  if (accent) {
    boxClass = 'rounded-xl border border-yellow-400/30 bg-yellow-400/5 p-4';
    iconClass = 'text-yellow-400';
  }

  return (
    <div className={boxClass}>
      <div className="flex items-center justify-between text-zinc-500">
        <span className="text-xs font-medium uppercase tracking-wider">{label}</span>
        <span className={iconClass}>{icon}</span>
      </div>
      <p className="mt-2 text-2xl font-semibold text-zinc-100">{value}</p>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-zinc-400">{label}</label>
      {children}
    </div>
  );
}