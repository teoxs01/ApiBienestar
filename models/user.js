'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    /**
     * Helper method for defining associations.
     */
    static associate(models) {
      user.belongsTo(models.rols, {
        foreignKey: 'rolId',
        as: 'rol'
      });
    }
  }
  user.init(
    {
      username: DataTypes.STRING,
      email: DataTypes.STRING,
      password: DataTypes.STRING,
      phone: DataTypes.STRING,
      birthday: DataTypes.DATE,
      document: DataTypes.STRING,
      gender: DataTypes.CHAR(1),
      state: DataTypes.STRING,
      rolId: DataTypes.INTEGER,
      passwordResetToken: DataTypes.STRING,
      passwordResetExpires: DataTypes.DATE
    },
    {
      sequelize,
      modelName: 'user',
    }
  );
  return user;
};
