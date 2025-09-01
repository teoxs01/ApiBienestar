const EventService = require('../services/eventService');

const getAllEvents = async (req, res) => {
    const allEvents = await EventService.getAllEvents();

    if (allEvents)
        res.status(200).send({ status: "OK", data: allEvents });
    else
        res.status(400).send({ status: "FAILED", data: allEvents }); 
};

const getEvent = async (req, res) => {
    let id = req.params.eventId;
    try {
        const event = await EventService.getEvent(id);
        res.status(200).send({ status: "OK", data: event });
    } catch (error) {
        res.status(error.status || 500).send({ status: "FAILED", data: { error: error.message } });
    }
};

const createEvent = async (req, res) => {
    let { name, description, starDate, endDate, categoryId, state, maxCapacity,userId} = req.body;
    const createdEvent = await EventService.createEvent(
        name,
        description,
        starDate,
        endDate,
        categoryId,
        state,
        maxCapacity,
        userId
    );
    if (createdEvent)
        res.status(201).send({ status: "OK", data: createdEvent });
    else
        res.status(400).send({ status: "FAILED", data: createdEvent });
};

const updateEvent = async (req, res) => {
    let id = req.params.eventId;
    let { name, description, starDate, endDate, categoryId, state, maxCapacity,userId} = req.body;
    const updatedEvent = await EventService.updateEvent(
        id,
        name,
        description,
        starDate,
        endDate,
        categoryId,
        state,
        maxCapacity,
        userId
    );
    if (updatedEvent) 
        res.status(200).send({ status: "OK", data: updatedEvent });
    else
        res.status(400).send({ status: "FAILED", data: updatedEvent });
};

const deleteEvent = async (req, res) => {
    let id = req.params.eventId;
    const deletedEvent = await EventService.deleteEvent(id);
    if (deletedEvent) 
        res.status(200).send({ status: "OK", data: deletedEvent });
    else
        res.status(400).send({ status: "FAILED", data: deletedEvent });
};

module.exports = {
    getAllEvents,
    getEvent,
    createEvent,
    updateEvent,
    deleteEvent
};