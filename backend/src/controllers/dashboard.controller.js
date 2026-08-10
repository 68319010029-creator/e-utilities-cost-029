const { Op, fn, col, literal } = require('sequelize');
const Expense = require('../models/expense.model');
const ExpenseCategory = require('../models/expenseCategory.model');
const BudgetCategory = require('../models/budgetCategory.model');
const sequelize = require('../config/db');

exports.summary = async (req, res, next) => {
  try {
    const year = req.query.year || new Date().getFullYear();
    const rows = await Expense.findAll({
      attributes: [
        [fn('MONTH', col('billing_month')), 'month'],
        [fn('SUM', col('amount')), 'total'],
      ],
      where: sequelize.where(fn('YEAR', col('billing_month')), year),
      group: [fn('MONTH', col('billing_month'))],
      order: [[literal('month'), 'ASC']],
      raw: true,
    });

    const monthly = Array.from({ length: 12 }, (_, i) => {
      const found = rows.find((r) => Number(r.month) === i + 1);
      return { month: i + 1, total: found ? Number(found.total) : 0 };
    });

    const yearTotal = monthly.reduce((sum, m) => sum + m.total, 0);
    const now = new Date();
    const currentMonth = monthly[now.getMonth()]?.total || 0;
    const prevMonth = now.getMonth() > 0 ? monthly[now.getMonth() - 1]?.total || 0 : 0;
    const change = prevMonth ? ((currentMonth - prevMonth) / prevMonth) * 100 : 0;

    res.json({ year: Number(year), monthly, yearTotal, currentMonth, prevMonth, changePercent: Number(change.toFixed(2)) });
  } catch (err) { next(err); }
};

exports.byCategory = async (req, res, next) => {
  try {
    const year = req.query.year || new Date().getFullYear();
    const rows = await Expense.findAll({
      attributes: [
        'expense_category_id',
        [fn('SUM', col('Expense.amount')), 'total'],
      ],
      include: [{ model: ExpenseCategory, as: 'expenseCategory', attributes: ['name', 'code'] }],
      where: sequelize.where(fn('YEAR', col('billing_month')), year),
      group: ['expense_category_id', 'expenseCategory.id'],
      raw: true,
      nest: true,
    });
    res.json(rows.map((r) => ({
      name: r.expenseCategory.name,
      code: r.expenseCategory.code,
      total: Number(r.total),
    })));
  } catch (err) { next(err); }
};

exports.byBudget = async (req, res, next) => {
  try {
    const year = req.query.year || new Date().getFullYear();
    const rows = await Expense.findAll({
      attributes: [
        'budget_category_id',
        [fn('SUM', col('Expense.amount')), 'total'],
      ],
      include: [{ model: BudgetCategory, as: 'budgetCategory', attributes: ['name', 'code'] }],
      where: sequelize.where(fn('YEAR', col('billing_month')), year),
      group: ['budget_category_id', 'budgetCategory.id'],
      raw: true,
      nest: true,
    });
    res.json(rows.map((r) => ({
      name: r.budgetCategory.name,
      code: r.budgetCategory.code,
      total: Number(r.total),
    })));
  } catch (err) { next(err); }
};

exports.compare = async (req, res, next) => {
  try {
    const { year1, year2 } = req.query;
    if (!year1 || !year2) return res.status(400).json({ message: 'กรุณาระบุ year1 และ year2' });

    async function monthlyFor(year) {
      const rows = await Expense.findAll({
        attributes: [[fn('MONTH', col('billing_month')), 'month'], [fn('SUM', col('amount')), 'total']],
        where: sequelize.where(fn('YEAR', col('billing_month')), year),
        group: [fn('MONTH', col('billing_month'))],
        raw: true,
      });
      return Array.from({ length: 12 }, (_, i) => {
        const found = rows.find((r) => Number(r.month) === i + 1);
        return found ? Number(found.total) : 0;
      });
    }

    const [m1, m2] = await Promise.all([monthlyFor(year1), monthlyFor(year2)]);
    res.json({ year1: Number(year1), year2: Number(year2), monthly1: m1, monthly2: m2 });
  } catch (err) { next(err); }
};
