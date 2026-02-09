const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/cartController');

router.get('/', auth, c.getCart);
router.post('/', auth, c.addItem);

module.exports = router;
