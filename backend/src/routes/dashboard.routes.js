const router = require('express').Router();
const dashboardController = require('../controllers/dashboard.controller');
const { authenticate } = require('../middlewares/auth.middleware');

router.use(authenticate);

router.get('/summary', dashboardController.summary);
router.get('/by-category', dashboardController.byCategory);
router.get('/by-budget', dashboardController.byBudget);
router.get('/compare', dashboardController.compare);

module.exports = router;
