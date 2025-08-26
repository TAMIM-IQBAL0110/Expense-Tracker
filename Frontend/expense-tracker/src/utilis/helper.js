import moment from "moment";

export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

export const  getInitials = (name)=>{
  if(!name) return "";

  const words = name.split(" ");
  let initials = "";

  for(let i = 0 ;i<Math.min(words.length,2);i++){
    initials += words[i][0];
  }

  return initials.toUpperCase();
};

export const addThousandsSeparator = (num)=>{
  if(num==null ||isNaN(num)) return "";
  const [integerPart,fractionalPart] = num.toString().split(".");
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g,",");
  return fractionalPart
    ?`${formattedInteger}.${fractionalPart}`
    : formattedInteger;
};

export const prepareExpenseBarChartData = (data = []) =>{
  const chartData = data.map((item) =>({
        category: item?.category,
        amount: item?.amount,

  }));
  return chartData;
};


// helper.js
// 

export const prepareIncomeBarChartData = (data = []) => {
  // 1. Group by date string
  const grouped = {};
  data.forEach((item) => {
    const dateKey = moment(item?.date).format("YYYY-MM-DD"); // sortable key
    if (!grouped[dateKey]) {
      grouped[dateKey] = 0;
    }
    grouped[dateKey] += Number(item?.amount);
  });
  // 2. Convert to array
  const result = Object.keys(grouped).map((dateKey) => ({
    dateKey,
    month: moment(dateKey).format("Do MMM"), // pretty label
    amount: grouped[dateKey],
  }));
  // 3. Sort by the actual date value
  result.sort((a, b) => new Date(a.dateKey) - new Date(b.dateKey));
  // 4. Return clean objects without dateKey
  return result.map(({ dateKey, ...rest }) => rest);
};

export const prepareExpenseLineChartData = (data = []) =>{
   const sortedData = [...data].sort((a,b) => new Date(a.date) -new Date(b.date));

   const charData = sortedData.map((item) =>({
      month: moment(item?.date).format('Do MMM'),
      amount: item?.amount,
      category: item?.category,
   }));

   return charData;
};
