const User=require('../models/user')
const Income =require('../models/Income')
const xlsx=require('xlsx');
exports.addIncome =async (req ,res) =>{
    const userId=req.user.id;

    try{
const {icon,source,amount,date}=req.body;
    if(!source || !amount || !date){
        return res.status(400).json({message:"All fields are required"});
    }
const newIncome=new Income({
    userId,
    icon,
    source,
    amount,
    date:new Date(date)
});
await newIncome.save();
res.status(200).json(newIncome);

} catch(error){
 return res.status(500).json({message:"server error"});
}
}
exports.getAllIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        const incomes = await Income.find({ userId }).sort({ date: -1 });
        res.status(200).json(incomes);  // <-- return result
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" }); 
    }
}

exports.deleteIncome = async (req, res) => {
    const userId = req.user.id;
    try {
        const income = await Income.findOneAndDelete({ _id: req.params.id, userId });
        
        if (!income) {
            return res.status(404).json({ message: "Income not found" });
        }

        res.json({ message: "Income deleted Successfully" }); 
    } catch (err) {
        console.error(err);
        return res.status(500).json({ message: "server error" }); 
    }
}

exports.downloadIncomeExcel = async (req, res) => {
  const userId = req.user.id;
  try {
    const incomes = await Income.find({ userId }).sort({ date: -1 });

    // Prepare data
    const data = incomes.map((item) => ({
      Source: item.source,
      Amount: item.amount,
      Date: new Date(item.date).toLocaleDateString(),
    }));

    // Create workbook + sheet
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(data);
    xlsx.utils.book_append_sheet(wb, ws, "Income");

    // Generate buffer instead of saving file
    const buffer = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });

    // Set response headers
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=incomedetails.xlsx"
    );
    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.send(buffer);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "server error" });
  }
};
