import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { FaChartBar } from "react-icons/fa";
import Loader from "../../common/Loader/Loader";

const COLORS = ["#58a6ff", "#8b7fff", "#3fb950", "#ffc107", "#ff4d4d"];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      <p className="chart-tooltip__value">{payload[0].value} personnel</p>
    </div>
  );
};

const DistributionChart = ({ data, loading }) => {
  return (
    <div>
      <h4 className="dashboard-page__section-title dashboard-page__section-title--sm">
        <FaChartBar size={14} /> Army Distribution
      </h4>

      <div className="dashboard-page__chart-wrapper">
        {loading ? (
          <div className="dashboard-page__loader-wrapper">
            <Loader text="Loading chart..." />
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255,255,255,0.06)"
                vertical={false}
              />
              <XAxis
                dataKey="category"
                stroke="#a6b0bf"
                tickLine={false}
                axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
              />
              <YAxis
                stroke="#a6b0bf"
                tickLine={false}
                axisLine={{ stroke: "rgba(255,255,255,0.1)" }}
              />
              <Tooltip
                content={<CustomTooltip />}
                cursor={{ fill: "rgba(88,166,255,0.08)", radius: 10 }}
                wrapperStyle={{ outline: "none" }}
              />
              <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={60}>
                {data?.map((entry, index) => (
                  <Cell key={entry.category} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default DistributionChart;