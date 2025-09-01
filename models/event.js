'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Event extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      // Event.belongsTo(models.Category,{
      //   foreignKey: 'categoryId',
      //   as: 'category'
      // });
      // // models.Category.hasMany(Event);
      // Event.belongsTo(models.user, {
      //   foreignKey: 'userId',
      //   as: 'user'
      // });

      // models/event.js
      Event.belongsTo(models.Category, { foreignKey: 'categoryId', as: 'category' });
      Event.belongsTo(models.user, { foreignKey: 'userId', as: 'user' });

    }
  }
  Event.init({
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    starDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
    categoryId: DataTypes.INTEGER,
    state: DataTypes.STRING,
    maxCapacity: DataTypes.INTEGER,
    userId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Event',
  });
  return Event;
};