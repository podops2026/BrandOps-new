"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

const dailySales = [
  { date: "01/03", orders: 120, revenue: 15000, items: 150 },
  { date: "02/03", orders: 98, revenue: 12500, items: 110 },
  { date: "03/03", orders: 145, revenue: 18200, items: 180 },
  { date: "04/03", orders: 110, revenue: 13800, items: 135 },
  { date: "05/03", orders: 160, revenue: 21000, items: 200 },
  { date: "06/03", orders: 135, revenue: 17500, items: 165 },
  { date: "07/03", orders: 180, revenue: 24000, items: 230 },
];

const topProducts = [
  { name: "Camiseta Básica Preta", revenue: 45000, units: 1200 },
  { name: "Moletom Cinza Mescla", revenue: 32000, units: 450 },
  { name: "Caneca Dev Life", revenue: 12000, units: 850 },
  { name: "Poster Minimalista", revenue: 8500, units: 320 },
  { name: "Boné Dad Hat", revenue: 6200, units: 210 },
];

export default function SalesPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-on-surface tracking-tight font-headline">
            Performance de Vendas
          </h1>
          <p className="text-on-surface-variant mt-1 text-sm">
            Análise detalhada de pedidos, faturamento e produtos mais vendidos.
          </p>
        </div>
        <div className="flex gap-3">
          <select className="bg-surface-container border border-outline-variant/20 text-on-surface text-sm rounded focus:ring-secondary/50 focus:border-secondary/50 block p-2.5">
            <option>Últimos 7 dias</option>
            <option>Últimos 30 dias</option>
            <option>Este Mês</option>
          </select>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-surface-container p-6 rounded shadow-sm relative overflow-hidden group border border-outline-variant/10">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Receita Total</p>
            <div className="p-1.5 bg-secondary/10 text-secondary rounded">
              <span className="material-symbols-outlined text-sm">trending_up</span>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-on-surface font-headline tabular-nums">R$ 122.000</h3>
          </div>
        </div>

        <div className="bg-surface-container p-6 rounded shadow-sm relative overflow-hidden group border border-outline-variant/10">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Pedidos</p>
            <div className="p-1.5 bg-tertiary/10 text-tertiary rounded">
              <span className="material-symbols-outlined text-sm">shopping_cart</span>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-on-surface font-headline tabular-nums">948</h3>
          </div>
        </div>

        <div className="bg-surface-container p-6 rounded shadow-sm relative overflow-hidden group border border-outline-variant/10">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Peças Vendidas</p>
            <div className="p-1.5 bg-primary/10 text-primary rounded">
              <span className="material-symbols-outlined text-sm">inventory_2</span>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-on-surface font-headline tabular-nums">1.170</h3>
          </div>
        </div>

        <div className="bg-surface-container p-6 rounded shadow-sm relative overflow-hidden group border border-outline-variant/10">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Ticket Médio</p>
            <div className="p-1.5 bg-secondary/10 text-secondary rounded">
              <span className="material-symbols-outlined text-sm">group</span>
            </div>
          </div>
          <div className="mt-4">
            <h3 className="text-2xl font-bold text-on-surface font-headline tabular-nums">R$ 128,69</h3>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-surface-container p-8 rounded border border-outline-variant/10">
          <h3 className="text-lg font-semibold text-on-surface mb-6 font-headline">
            Evolução de Receita e Pedidos
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={dailySales}
                margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#23293c"
                />
                <XAxis
                  dataKey="date"
                  stroke="#6b7a99"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  yAxisId="left"
                  stroke="#6b7a99"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$ ${value / 1000}k`}
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="#6b7a99"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid rgba(35, 41, 60, 0.5)",
                    backgroundColor: "#0c1324",
                    color: "#bcc7de",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.3)",
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#bcc7de' }} />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="revenue"
                  name="Receita"
                  stroke="#4edea3"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#0c1324", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#4edea3" }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="orders"
                  name="Pedidos"
                  stroke="#f43f5e"
                  strokeWidth={3}
                  dot={{ r: 4, fill: "#0c1324", strokeWidth: 2 }}
                  activeDot={{ r: 6, fill: "#f43f5e" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-surface-container p-8 rounded border border-outline-variant/10">
          <h3 className="text-lg font-semibold text-on-surface mb-6 font-headline">
            Top Produtos (Receita)
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={topProducts}
                layout="vertical"
                margin={{ top: 10, right: 30, left: 40, bottom: 0 }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  horizontal={true}
                  vertical={false}
                  stroke="#23293c"
                />
                <XAxis
                  type="number"
                  stroke="#6b7a99"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `R$ ${value / 1000}k`}
                />
                <YAxis
                  dataKey="name"
                  type="category"
                  stroke="#bcc7de"
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                  width={120}
                />
                <Tooltip
                  cursor={{ fill: "#191f31" }}
                  contentStyle={{
                    borderRadius: "4px",
                    border: "1px solid rgba(35, 41, 60, 0.5)",
                    backgroundColor: "#0c1324",
                    color: "#bcc7de",
                    boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.3)",
                  }}
                  formatter={(value: any) => [`R$ ${value}`, "Receita"]}
                />
                <Bar
                  dataKey="revenue"
                  fill="#4edea3"
                  radius={[0, 4, 4, 0]}
                  barSize={24}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
