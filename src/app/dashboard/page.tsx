import React from "react";
import { statsData, revenueChartData, recentOrders, topProducts } from "@/lib/data";
import StatusBadge from "@/components/StatusBadge";

function StatCard({ title, value, change, trend, icon }: (typeof statsData)[0]) {
  const iconMap: Record<string, React.ReactNode> = {
    revenue: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
      </svg>
    ),
    users: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
      </svg>
    ),
    orders: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
      </svg>
    ),
    conversion: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
      </svg>
    ),
  };

  return (
    <div className="card p-6">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="text-2xl font-bold text-slate-800 mt-1">{value}</p>
          <div className="flex items-center gap-1 mt-2">
            {trend === "up" ? (
              <svg className="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 4.5l15 15m0 0V8.25m0 11.25H8.25" />
              </svg>
            )}
            <span className={`text-sm font-medium ${trend === "up" ? "text-emerald-600" : "text-red-600"}`}>
              {change}
            </span>
            <span className="text-xs text-slate-400 ml-1">vs last month</span>
          </div>
        </div>
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          icon === "revenue" ? "bg-emerald-50 text-emerald-600" :
          icon === "users" ? "bg-blue-50 text-blue-600" :
          icon === "orders" ? "bg-amber-50 text-amber-600" :
          "bg-violet-50 text-violet-600"
        }`}>
          {iconMap[icon]}
        </div>
      </div>
    </div>
  );
}

function RevenueChart() {
  const maxValue = Math.max(...revenueChartData.map((d) => d.value));

  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-slate-800">Revenue Overview</h3>
          <p className="text-sm text-slate-500 mt-0.5">Monthly revenue for 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-secondary text-xs !py-1.5 !px-3">6 Months</button>
          <button className="text-xs font-medium text-primary-600 bg-primary-50 px-3 py-1.5 rounded-lg">12 Months</button>
        </div>
      </div>

      <div className="flex items-end gap-2 h-56">
        {revenueChartData.map((item, index) => {
          const height = (item.value / maxValue) * 100;
          return (
            <div key={item.month} className="flex-1 flex flex-col items-center gap-2 group">
              <div className="relative w-full flex justify-center">
                <div
                  className="w-full max-w-[32px] bg-primary-100 rounded-t-md group-hover:bg-primary-500 transition-all duration-200 cursor-pointer relative"
                  style={{ height: `${height}%`, minHeight: "4px" }}
                >
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    ${(item.value / 1000).toFixed(1)}k
                  </div>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 font-medium">{item.month}</span>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-primary-500"></div>
          <span className="text-xs text-slate-500">Revenue</span>
        </div>
        <div className="text-xs text-slate-400">
          Total: <span className="font-semibold text-slate-700">$84,100</span>
        </div>
      </div>
    </div>
  );
}

function RecentOrdersTable() {
  return (
    <div className="card">
      <div className="flex items-center justify-between p-6 pb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-800">Recent Orders</h3>
          <p className="text-sm text-slate-500 mt-0.5">Latest transactions</p>
        </div>
        <button className="btn-secondary text-xs !py-1.5">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-t border-b border-slate-100">
              <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Order</th>
              <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Customer</th>
              <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3 hidden md:table-cell">Product</th>
              <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Amount</th>
              <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3">Status</th>
              <th className="text-left text-xs font-medium text-slate-500 uppercase tracking-wider px-6 py-3 hidden sm:table-cell">Date</th>
            </tr>
          </thead>
          <tbody>
            {recentOrders.map((order) => (
              <tr key={order.id} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-3.5">
                  <span className="text-sm font-medium text-primary-600">{order.id}</span>
                </td>
                <td className="px-6 py-3.5">
                  <div>
                    <p className="text-sm font-medium text-slate-700">{order.customer}</p>
                    <p className="text-xs text-slate-400">{order.email}</p>
                  </div>
                </td>
                <td className="px-6 py-3.5 hidden md:table-cell">
                  <span className="text-sm text-slate-600">{order.product}</span>
                </td>
                <td className="px-6 py-3.5">
                  <span className="text-sm font-medium text-slate-700">{order.amount}</span>
                </td>
                <td className="px-6 py-3.5">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-6 py-3.5 hidden sm:table-cell">
                  <span className="text-sm text-slate-500">{order.date}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TopProductsList() {
  return (
    <div className="card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-base font-semibold text-slate-800">Top Products</h3>
          <p className="text-sm text-slate-500 mt-0.5">Best selling this month</p>
        </div>
      </div>
      <div className="space-y-4">
        {topProducts.map((product, index) => (
          <div key={product.name} className="flex items-center gap-4">
            <span className="text-sm font-semibold text-slate-400 w-6">#{index + 1}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-700 truncate">{product.name}</p>
                <span className="text-sm font-semibold text-slate-700 ml-2">{product.revenue}</span>
              </div>
              <div className="flex items-center justify-between mt-1.5">
                <div className="flex-1 bg-slate-100 rounded-full h-1.5 mr-4">
                  <div
                    className="bg-primary-500 rounded-full h-1.5 transition-all duration-500"
                    style={{ width: `${(product.sales / 3000) * 100}%` }}
                  />
                </div>
                <div className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                  <span className="text-xs font-medium text-emerald-600">{product.growth}</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-1">{product.sales.toLocaleString()} sales</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div>
      {/* Page title */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Welcome back, John. Here&apos;s what&apos;s happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        {statsData.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Revenue Chart */}
      <div className="mb-6">
        <RevenueChart />
      </div>

      {/* Bottom Grid: Recent Orders + Top Products */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentOrdersTable />
        </div>
        <div>
          <TopProductsList />
        </div>
      </div>
    </div>
  );
}
