const bcrypt = require('bcrypt');
const sequelize = require('./config/db');
const User = require('./models/user.model');
const ExpenseCategory = require('./models/expenseCategory.model');
const BudgetCategory = require('./models/budgetCategory.model');
require('./models/expense.model');

const expenseCategories = [
  { name: 'ค่าไฟฟ้า', code: 'ELEC' },
  { name: 'ค่าพลังงาน', code: 'ENERGY' },
  { name: 'ค่าน้ำประปา', code: 'WATER' },
  { name: 'ค่าอินเตอร์เน็ต', code: 'INTERNET' },
  { name: 'ค่าโทรศัพท์', code: 'PHONE' },
  { name: 'ค่าไปรษณีย์', code: 'POST' },
  { name: 'ค่าทิ้งขยะ', code: 'WASTE' },
];

const budgetCategories = [
  { name: 'งบประมาณ (ปวช.)', code: 'PVC' },
  { name: 'งบประมาณ (ปวส.)', code: 'PVS' },
  { name: 'เงินรายได้สถานศึกษา', code: 'INCOME' },
];

async function seed() {
  await sequelize.sync();

  for (const c of expenseCategories) {
    await ExpenseCategory.findOrCreate({ where: { code: c.code }, defaults: c });
  }
  for (const b of budgetCategories) {
    await BudgetCategory.findOrCreate({ where: { code: b.code }, defaults: b });
  }

  const existingAdmin = await User.findOne({ where: { username: 'admin' } });
  if (!existingAdmin) {
    const hash = await bcrypt.hash('admin123', 10);
    await User.create({
      username: 'admin',
      password: hash,
      full_name: 'ผู้ดูแลระบบ',
      role: 'admin',
    });
    console.log('✅ สร้างผู้ใช้ admin (username: admin / password: admin123) — กรุณาเปลี่ยนรหัสผ่านทันที');
  }

  console.log('✅ Seed ข้อมูลเริ่มต้นเรียบร้อย');
  process.exit(0);
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
