'use client';

import React from 'react';

interface ChartData {
  date: string;
  revenue: number;
  orders: number;
}

interface AnalyticsChartProps {
  data: ChartData[];
}

const AnalyticsChart: React.FC<AnalyticsChartProps> = ({ data }) => {
  const maxRevenue = Math.max(...data.map((d) => d.revenue), 1);
  const totalRevenue = data.reduce((sum, d) => sum + d.revenue, 0);

  return (
    <div className="space-y-6">
      {/* Bar Chart */}
      <div>
        <div className="flex items-end justify-between gap-2 h-64 mb-4">
          {data.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col items-center">
                <div className="text-xs font-semibold text-slate-700 mb-2">
                  ${day.revenue.toFixed(0)}
                </div>
                <div className="w-full flex items-end justify-center h-44">
                  <div
                    className="w-10 bg-linear-to-t from-slate-900 to-slate-700 rounded-t-lg transition-all hover:from-slate-800 hover:to-slate-600 cursor-pointer"
                    style={{ height: `${(day.revenue / maxRevenue) * 100}%` }}
                    title={`${day.date}: $${day.revenue.toFixed(2)}, ${day.orders} orders`}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* X-axis labels */}
        <div className="flex justify-between gap-2">
          {data.map((day, index) => (
            <div key={index} className="flex-1 text-center">
              <p className="text-sm font-medium text-slate-600">{day.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-200">
        <div>
          <p className="text-xs text-slate-600 font-medium">Total Revenue</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">${totalRevenue.toFixed(2)}</p>
        </div>
        <div>
          <p className="text-xs text-slate-600 font-medium">Daily Average</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            ${(totalRevenue / data.length).toFixed(2)}
          </p>
        </div>
        <div>
          <p className="text-xs text-slate-600 font-medium">Total Orders</p>
          <p className="text-2xl font-bold text-slate-900 mt-1">
            {data.reduce((sum, d) => sum + d.orders, 0)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsChart;
