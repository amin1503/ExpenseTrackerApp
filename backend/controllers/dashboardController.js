const Income = require("../models/Income");
const Expense = require("../models/Expense");
const { Types } = require("mongoose");

exports.getDashboardData = async (req, res) => {
  try {
    const userId = req.user.id;
    const userObjectId = new Types.ObjectId(String(userId));

    // Total income
    const totalIncome = await Income.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // Total expense
    const totalExpense = await Expense.aggregate([
      { $match: { userId: userObjectId } },
      { $group: { _id: null, total: { $sum: "$amount" } } },
    ]);

    // Last 60 days income
    const last60daysintrans = await Income.find({
      userId,
      date: { $gte: new Date(Date.now() - 60 * 24 * 60 * 60 * 1000) },
    }).sort({ date: -1 });

    const incomeLast60days = last60daysintrans.reduce(
      (sum, tx) => sum + tx.amount,
      0
    );

    // Last 30 days expenses
    const last30daysexpen = await Expense.find({
      userId,
      date: { $gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) },
    }).sort({ date: -1 });

    const expenseLast30days = last30daysexpen.reduce(
      (sum, tx) => sum + tx.amount,
      0
    );

    // Recent transactions (last 5 income + last 5 expenses)
    const incomeTx = await Income.find({ userId }).sort({ date: -1 }).limit(5);
    const expenseTx = await Expense.find({ userId }).sort({ date: -1 }).limit(5);

    const lasttransactions = [
      ...incomeTx.map((t) => ({ ...t.toObject(), type: "income" })),
      ...expenseTx.map((t) => ({ ...t.toObject(), type: "expense" })),
    ].sort((a, b) => b.date - a.date);

    // Response
    res.json({
      totalBalance:
        (totalIncome[0]?.total || 0) - (totalExpense[0]?.total || 0),
      totalIncome: totalIncome[0]?.total || 0,
      totalExpenses: totalExpense[0]?.total || 0,
      last30daysExpenses: {
        total: expenseLast30days,
        transactions: last30daysexpen,
      },
      last60daysIncome: {
        total: incomeLast60days,
        transactions: last60daysintrans,
      },
      recentTransactions: lasttransactions,
    });
  } catch (err) {
    console.error("Dashboard error:", err);
    res.status(500).json({ message: "server error", err });
  }
};
