const { Router } = require('express');
const router = Router();
const userService = require('../../../controllers/userController');


router.get('/', userService.getAllUsers);
router.get('/:id', userService.getUser);
router.post('/', userService.createUser);
router.put('/:id', userService.updateUser);
router.delete('/:id', userService.deleteUser);

module.exports = router;