const { Router } = require('express');
const router = Router();
const rolController = require('../../../controllers/rolcontroller');


router.get('/', rolController.getAllRoles);
router.get('/:id', rolController.getRole);
router.post('/', rolController.createRole);
router.put('/:id', rolController.updateRole);
router.delete('/:id', rolController.deleteRole);

module.exports = router;