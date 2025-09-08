import React from "react";

const CustomLegend = ({ payload, total }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-4">
      {/* Total Balance */}
      <div className="mb-2">
        <p className="text-lg font-semibold text-gray-800">Total Balance</p>
        <p className="text-2xl font-bold text-green-600">{total}</p>
      </div>

      {/* Legend items */}
      <div className="flex flex-wrap justify-center gap-4 mt-2">
        {payload?.map((entry, index) => (
          <div key={`item-${index}`} className="flex items-center space-x-2">
            <span
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-700">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CustomLegend;
