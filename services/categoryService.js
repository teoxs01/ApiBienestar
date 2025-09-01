const db = require('../models');

const getAllCategories = async () => {
    try {
        let categories = await db.Category.findAll();
        return categories;
    } catch (error) {
        return error.message || "Error al obtener las  categorias";
    }
};

const getCategory = async (id) => {
    try {
        let Category = await db.Category.findByPk(id);
        return Category;
    } catch (error) {
        throw { status: 500, message: error.message || "Error al obtener la Categoria" };
    }
};

const createCategory = async (name, description,image) => {
    try {
        let newCategory = await db.Category.create({
            name,
            description,
            image
        });
        return newCategory;
    } catch (error) {
        return error.message || "Error al crear la Categoria";
    }
};

const updateCategory = async (id, name, description,image) => {
    try {
        let updatedCategory = await db.Category.update({
            name,
            description,
            image
        }, {
            where: { id: id },
        });
        return updatedCategory;
    } catch (error) {
        return error.message || "Error al actualizar la Categoria";
    }
};

const deleteCategory = async (id) => {
    try {
        let deletedCategory = await db.Category.destroy({
            where: { id: id }
        });
        return deletedCategory;
    } catch (error) {
        return error.message || "Error al eliminar la Categoria";
    }
};

module.exports = {
    getAllCategories,
    getCategory,
    createCategory,
    updateCategory,
    deleteCategory
};