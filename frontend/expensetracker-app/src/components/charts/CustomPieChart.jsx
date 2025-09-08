import React from 'react';
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import CustomToolTip from './CustomToolTip';
import CustomLegend from './CustomLegend';

const CustomPieChart = ({ data, label, totalAmount, colors, showTextAnchor }) => {
  return (
    <ResponsiveContainer width="100%" height={380}>
      <PieChart>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="name"
          cx="50%"   // changed to center it properly
          cy="50%"
          innerRadius={100}
          outerRadius={130}
          labelLine={false}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>

        {/* Custom Tooltip */}
        <Tooltip content={<CustomToolTip />} />

        {/* Custom Legend with Total */}
        <Legend content={(props) => <CustomLegend {...props} total={totalAmount} />} />

        {/* Center Text */}
        {showTextAnchor && (
          <>
            <text
              x="50%"
              y="48%"
              textAnchor="middle"
              fill="#666"
              fontSize="14px"
            >
              {label}
            </text>
            <text
              x="50%"
              y="54%"
              textAnchor="middle"
              fill="#333"
              fontSize="24px"
              fontWeight="600"   // fixed
            >
              {totalAmount}
            </text>
          </>
        )}
      </PieChart>
    </ResponsiveContainer>
  );
};

export default CustomPieChart;
