'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Bookings', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      user_id: {
        type: Sequelize.INTEGER
      },
      room_id: {
        type: Sequelize.STRING,
        references: {
          model: 'Rooms', 
          key: 'room_id',
        },
        onUpdate: 'CASCADE', 
        onDelete: 'CASCADE' 
      },
      tool_id: {
        type: Sequelize.STRING,
        references: {
          model: 'Tools', 
          key: 'tool_id',
        },
        onUpdate: 'CASCADE', 
        onDelete: 'CASCADE' 
      },
      peminjam: {
        type: Sequelize.STRING
      },
      kontak: {
        type: Sequelize.STRING
      },
      booking_date: {
        type: Sequelize.DATE
      },
      start_time: {
        type: Sequelize.TIME
      },
      end_time: {
        type: Sequelize.TIME
      },
      booking_status: {
        type: Sequelize.ENUM,
        values: ['pending', 'approved', 'rejected', 'returned', 'moved'],
        defaultValue: 'pending'
      },
      verified_admin_lab: {
        allowNull: true,
        type: Sequelize.BOOLEAN,
      },
      verified_admin_room: {
        allowNull: true,
        type: Sequelize.BOOLEAN,
      },
      verified_admin_leader: {
        allowNull: true,
        type: Sequelize.BOOLEAN,
      },
      verified_admin_tu: {
        allowNull: true,
        type: Sequelize.BOOLEAN,
      },
      jenis_pengguna: {
        allowNull: true,
        type: Sequelize.STRING,
      },
      jenis_kegiatan: {
        allowNull: true,
        type: Sequelize.STRING,
      },
      path_file: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      is_admin: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
        allowNull: false,
      },
      note: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      quantity: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      desk_activity: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      dept: {
        type: Sequelize.STRING,
        allowNull: true,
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
    await queryInterface.dropTable('Bookings');
  }
};