import moment from "moment";

export const validateEmail=(email)=>{
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email)
};

export const addThousandsSeparator = (num) => {
  if (num == null || isNaN(num)) return "";

  const [integerPart, fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

  return fractionalPart
    ? `${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};

// export const prepareExpenseBarChartData = (data = []) =>
//   data.map((item) => ({
//     category: item?.category || "Unknown",
//     amount: item?.amount || 0,
//   }))


export const prepareExpenseBarChartData = (data = []) => {
  const grouped = {};

  data.forEach((item) => {
    const month = moment(item?.date).format("MMM");
    grouped[month] = (grouped[month] || 0) + (item?.amount || 0);
  });

  return Object.entries(grouped).map(([month, amount]) => ({
    month,
    amount,
  }));
};


  export const prepareIncomeBarChartData = (data = []) =>
  {
    const sortedData=[...data].sort((a,b)=>new Date(a.Date)-new Date(b.Date))
    const chartData=sortedData.map((item) => ({
      month:moment(item?.Date).format("Do MM"),
    amount: item?.amount,
    source: item?.source

  }))
  return chartData;
  }

  // export const prepareExpenseLineChartData=(data=[])=>{
  //     const sortedData=[...data].sort((a,b)=>new Date(a.Date)-new Date(b.Date))
  //     const chartData=sortedData.map((item) => ({
  //     month:moment(item?.Date).format("Do MM"),
  //   amount: item?.amount,
  //   category: item?.category
    
  //     }))
  // return chartData;

  // }

  export const prepareExpenseLineChartData = (transactions) => {
  if (!transactions || transactions.length === 0) return [];

  return transactions.map((item) => {
    const date = new Date(item.date); // Ensure your API sends a date field
    const month = date.toLocaleString("default", { month: "short" }); // e.g., Sep
    return {
      month,              // for XAxis
      amount: item.amount // for AreaChart
    };
  });
};
