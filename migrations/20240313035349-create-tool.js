'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Tools', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      tool_id: {
        type: Sequelize.STRING,
        unique: true,
        allowNull: false
      },
      name_tool: {
        type: Sequelize.STRING
      },
      alamat_tool: {
        type: Sequelize.STRING
      },
      kondisi: {
        type: Sequelize.STRING
      },
      jumlah: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      deskripsi: {
        type: Sequelize.TEXT
      },
      gambar_tool: {
        type: Sequelize.STRING
      },
      pengelola: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      require_double_verification: {
        type: Sequelize.BOOLEAN,
        defaultValue: false, 
        allowNull: false,
      },
      type: {
        type: Sequelize.ENUM,
        values: ['lab', 'multimedia'],
        default: 'lab'
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Tools');
  }
};