const { Router } = require('express');
const router = Router();
const EventController = require('../../../controllers/eventController');


router.get('/', EventController.getAllEvents);
router.get('/:eventId', EventController.getEvent);
router.post('/', EventController.createEvent);
router.put('/:eventId', EventController.updateEvent);
router.delete('/:eventId', EventController.deleteEvent);

module.exports = router;