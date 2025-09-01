const db = require('../models');

const getAllUsers = async () => {
    try {
        let users = await db.user.findAll({
            include: [{
                model: db.rols,
                attributes: ['name'],
                as: 'rol'
            }]
        });
        return users;
    } catch (error) {
        return error.message || "Error al obtener los usuarios";
    }
};

const getUser = async (id) => {
    try {
        let user = await db.user.findByPk(id, {
            include: [{
                model: db.rols,
                attributes: ['name'],
                as: 'rol'
            }]
        });
        return user;
    } catch (error) {
        throw { status: 500, message: error.message || "Error al obtener el usuario" };
    }
};

const createUser = async (data) => {
    try {
        let newUser = await db.user.create({
            username: data.username,
            email: data.email,
            password: data.password,
            phone: data.phone,
            birthday: data.birthday,
            document: data.document,
            gender: data.gender,
            state: data.state,
            rolId: data.rolId,
            passwordResetToken: data.passwordResetToken,
            passwordResetExpires: data.passwordResetExpires
        });
        return newUser;
    } catch (error) {
        return error.message || "Error al crear el usuario";
    }
};

const updateUser = async (id, data) => {
    try {
        let updatedUser = await db.user.update(
            {
                username: data.username,
                email: data.email,
                password: data.password,
                phone: data.phone,
                birthday: data.birthday,
                document: data.document,
                gender: data.gender,
                state: data.state,
                rolId: data.rolId,
                passwordResetToken: data.passwordResetToken,
                passwordResetExpires: data.passwordResetExpires
            },
            { where: { id: id } }
        );
        return updatedUser;
    } catch (error) {
        return error.message || "Error al actualizar el usuario";
    }
};

const deleteUser = async (id) => {
    try {
        let deletedUser = await db.user.destroy({ where: { id: id } });
        return deletedUser;
    } catch (error) {
        return error.message || "Error al eliminar el usuario";
    }
};

module.exports = {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
};
