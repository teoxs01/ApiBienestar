'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class rols extends Model {
    /**
     * Helper method for defining associations.
     */
    static associate(models) {
      rols.hasMany(models.user, {
        foreignKey: 'rolId',
        as: 'users'
      });
    }
  }
  rols.init(
    {
      name: DataTypes.STRING
    },
    {
      sequelize,
      modelName: 'rols',
    }
  );
  return rols;
};
