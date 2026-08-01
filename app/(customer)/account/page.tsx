import Link from 'next/link';
import { redirect } from 'next/navigation';
import {
  Bell,
  CreditCard,
  HelpCircle,
  Lock,
  MapPin,
  Package,
  Palette,
  Pencil,
  Receipt,
  Settings,
  ShoppingCart,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { getCurrentUser } from '@/actions/user';
import { getOrders } from '@/actions/order';
import { getFavorites } from '@/actions/favorite';
import { getCart } from '@/actions/cart';
import { getAddresses } from '@/actions/address';
import { getRecentlyViewed } from '@/actions/recentlyViewed';
import { formatEstimatedDelivery } from '@/lib/checkout';
import { getRecommendedProducts } from '@/lib/recommendations';
import AccountCard, { type AccountCardLink } from '@/components/account/AccountCard';
import LogoutCard from '@/components/account/LogoutCard';
import ProductMiniCard from '@/components/account/ProductMiniCard';
import RecentlyViewedCard from '@/components/account/RecentlyViewedCard';
import { Heart as HeartIcon } from 'lucide-react';

function formatMoney(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatOrderDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export default async function AccountPage() {
  const currentUser = await getCurrentUser();
  if (!currentUser) redirect('/signin?redirect=/account');

  const [ordersResult, favorites, cartItems, addressesResult, recentlyViewed] = await Promise.all([
    getOrders(),
    getFavorites(),
    getCart(),
    getAddresses(),
    getRecentlyViewed(),
  ]);

  const orders = ordersResult.ok ? ordersResult.data : [];
  const addresses = addressesResult.ok ? addressesResult.data : [];
  const recentOrders = orders.slice(0, 3);
  const recentTransactions = orders.slice(0, 3);
  const recommendedProducts = await getRecommendedProducts(6);
  const cartQuantity = cartItems.reduce((sum, it) => sum + it.quantity, 0);

  const cardData: { icon: typeof Package; title: string; href?: string; links: AccountCardLink[]; badge?: number }[] = [
    {
      icon: Package,
      title: 'Your Orders',
      href: '/account/orders',
      links: [
        { label: 'View order history', href: '/account/orders' },
        { label: 'Track order', href: '/account/orders' },
        { label: 'Buy Again', href: '/account/orders' },
      ],
    },
    {
      icon: HeartIcon,
      title: 'Your Favorites',
      href: '/favourites',
      badge: favorites.length,
      links: [
        { label: 'Wishlist', href: '/favourites' },
        { label: 'Remove', href: '/favourites' },
        { label: 'Move to Cart', href: '/favourites' },
      ],
    },
    {
      icon: ShoppingCart,
      title: 'Your Cart',
      href: '/cart',
      badge: cartQuantity,
      links: [
        { label: 'View Cart', href: '/cart' },
        { label: 'Checkout', href: '/checkout' },
      ],
    },
    {
      icon: Palette,
      title: 'Saved Designs',
      href: '/account/saved-designs',
      links: [{ label: 'View saved designs', href: '/account/saved-designs' }],
    },
    {
      icon: CreditCard,
      title: 'Your Payments',
      href: '/account/payments',
      links: [
        { label: 'Saved Cards', href: '/account/payments' },
        { label: 'UPI', href: '/account/payments' },
        { label: 'Payment Methods', href: '/account/payments' },
      ],
    },
    {
      icon: MapPin,
      title: 'Your Addresses',
      href: '/account/addresses',
      badge: addresses.length,
      links: [
        { label: 'Add Address', href: '/account/addresses' },
        { label: 'Edit Address', href: '/account/addresses' },
        { label: 'Delete Address', href: '/account/addresses' },
      ],
    },
    {
      icon: Lock,
      title: 'Login & Security',
      href: '/account/edit',
      links: [
        { label: 'Change Password', href: '/forgot-password' },
        { label: 'Reset Password', href: '/forgot-password' },
        { label: 'Update Email', href: '/account/edit' },
        { label: 'Update Phone', href: '/account/edit' },
      ],
    },
    {
      icon: Wallet,
      title: 'Transactions',
      href: '/account/orders',
      links: [
        { label: 'Payment History', href: '/account/orders' },
        { label: 'Invoice', href: '/account/orders' },
      ],
    },
    {
      icon: Bell,
      title: 'Notifications',
      links: [
        { label: 'Order Updates' },
        { label: 'Offers' },
      ],
    },
    {
      icon: Settings,
      title: 'Account Settings',
      href: '/account/edit',
      links: [{ label: 'Edit profile details', href: '/account/edit' }],
    },
    {
      icon: HelpCircle,
      title: 'Help & Support',
      links: [{ label: 'help@printora.com' }, { label: '02522-669393' }],
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1300px] px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
        <div className="flex items-center gap-4">
          <span className="flex h-16 w-16 flex-none items-center justify-center rounded-full bg-[#2563EB] text-[22px] font-bold text-white">
            {initials(currentUser.name)}
          </span>
          <div>
            <p className="text-[14px] text-slate-500">Welcome back,</p>
            <h1 className="text-[22px] font-bold text-slate-900">{currentUser.name}</h1>
            <p className="text-[13.5px] text-slate-500">{currentUser.email}</p>
          </div>
        </div>
        <Link
          href="/account/edit"
          className="flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-[13.5px] font-semibold text-slate-700 transition hover:border-blue-300 hover:text-blue-700"
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit Profile
        </Link>
      </div>

      {/* Card grid */}
      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cardData.map((card) => (
          <AccountCard key={card.title} icon={card.icon} title={card.title} href={card.href} links={card.links} badge={card.badge} />
        ))}
        <LogoutCard />
      </div>

      {/* Recent Orders */}
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[19px] font-bold text-slate-900">Recent Orders</h2>
          <Link href="/account/orders" className="text-[13px] font-semibold text-blue-600 hover:underline">
            View all
          </Link>
        </div>
        {recentOrders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center text-[14px] text-slate-500">
            No orders yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {recentOrders.map((order) => (
              <div key={order.orderId} className="rounded-2xl border border-slate-200/80 bg-white p-4">
                <p className="text-[12px] text-slate-400">{formatOrderDate(order.orderDate)}</p>
                <p className="mt-1 truncate text-[14px] font-semibold text-slate-900">{order.items[0]?.productName}</p>
                {order.items.length > 1 && (
                  <p className="text-[12px] text-slate-500">+{order.items.length - 1} more item{order.items.length > 2 ? 's' : ''}</p>
                )}
                <div className="mt-3 flex items-center justify-between">
                  <p className="text-[15px] font-bold text-slate-950">{formatMoney(order.grandTotal)}</p>
                  <p className="text-[11.5px] text-slate-400">Delivery {formatEstimatedDelivery(order.estimatedDelivery)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recent Transactions */}
      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <Receipt className="h-4.5 w-4.5 text-slate-500" />
          <h2 className="text-[19px] font-bold text-slate-900">Recent Transactions</h2>
        </div>
        {recentTransactions.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center text-[14px] text-slate-500">
            No transactions yet.
          </p>
        ) : (
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            {recentTransactions.map((order, i) => (
              <div
                key={order.orderId}
                className={`flex flex-wrap items-center justify-between gap-3 px-5 py-4 text-[13.5px] ${i > 0 ? 'border-t border-slate-100' : ''}`}
              >
                <div>
                  <p className="font-semibold text-slate-900">{order.orderId}</p>
                  <p className="text-slate-500">{formatOrderDate(order.orderDate)} · {order.payment.method.replace('-', ' ')}</p>
                </div>
                <p className="font-bold text-slate-950">{formatMoney(order.grandTotal)}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Recently Viewed */}
      <section className="mt-10">
        <h2 className="mb-4 text-[19px] font-bold text-slate-900">Recently Viewed Products</h2>
        {recentlyViewed.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-8 text-center text-[14px] text-slate-500">
            You haven&apos;t viewed any products yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {recentlyViewed.map((item) => (
              <RecentlyViewedCard key={item.productId} item={item} />
            ))}
          </div>
        )}
      </section>

      {/* Recommended */}
      <section className="mt-10 pb-4">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-4.5 w-4.5 text-slate-500" />
          <h2 className="text-[19px] font-bold text-slate-900">Recommended Products</h2>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {recommendedProducts.map((product) => (
            <ProductMiniCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
