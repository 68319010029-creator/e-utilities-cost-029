const app = require('./app');
const sequelize = require('./config/db');

const PORT = process.env.PORT || 3000;

// Load models & associations
require('./models/user.model');
require('./models/expenseCategory.model');
require('./models/budgetCategory.model');
require('./models/expense.model');

async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ เชื่อมต่อฐานข้อมูลสำเร็จ');

    await sequelize.sync(); // creates tables if they don't exist
    console.log('✅ Sync โครงสร้างฐานข้อมูลเรียบร้อย');

    app.listen(PORT, () => {
      console.log(`🚀 Server กำลังทำงานที่พอร์ต ${PORT}`);
    });
  } catch (err) {
    console.error('❌ ไม่สามารถเชื่อมต่อฐานข้อมูลได้:', err.message);
    process.exit(1);
  }
}

start();
