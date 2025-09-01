const db = require('../models');

const getAllEvents = async () => {
    try {
        let Events = await db.Event.findAll({
            include: [{
                model: db.Category,
                attributes: ['name'],
                as: 'category'
            }]
        });
        return Events;
    } catch (error) {
        return error.message || "Error al obtener los eventos";
    }
};

const getEvent = async (id) => {
    try {
        let Event = await db.Event.findByPk(id, {
            include: [{
                model: db.Category,
                attributes: ['name'],
                as: 'category'
            }]
        });
        return Event;
    } catch (error) {
        throw { status: 500, message: error.message || "Error al obtener el Evento" };
    }
};

const createEvent = async (name, description, starDate, endDate, categoryId, state, maxCapacity,userId) => {
    try {
        let newEvent = await db.Event.create({
            name,
            description,
            starDate,
            endDate,
            categoryId,
            state,
            maxCapacity,
            userId 
        });
        return newEvent;
    } catch (error) {
        return error.message || "Error al crear el Evento";
    }
};

const updateEvent = async (id, name, description, starDate, endDate, categoryId, state, maxCapacity,userId) => {
    try {
        let updatedevent = await db.Event.update({
            name,
            description,
            starDate,
            endDate,
            categoryId,
            state,
            maxCapacity,
            userId
        }, {
            where: { id: id },
        });
        return updatedevent;
    } catch (error) {
        return error.message || "Error al actualizar el Evento";
    }
};

const deleteEvent = async (id) => {
    try {
        let deletedEvent = await db.Event.destroy({
            where: { id: id }
        });
        return deletedEvent;
    } catch (error) {
        return error.message || "Error al eliminar el Evento";
    }
};

module.exports = {
    getAllEvents,
    getEvent,
    createEvent,
    updateEvent,
    deleteEvent
};