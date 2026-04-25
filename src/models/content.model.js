const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Content = sequelize.define('Content', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },

    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },

    subject: { type: DataTypes.STRING, allowNull: false },

    file_path: { type: DataTypes.STRING, allowNull: false },
    file_type: { type: DataTypes.STRING },
    file_size: { type: DataTypes.INTEGER },

    status: {
        type: DataTypes.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending'
    },

    rejection_reason: { type: DataTypes.TEXT },

    start_time: { type: DataTypes.DATE },
    end_time: { type: DataTypes.DATE },

    duration: { type: DataTypes.INTEGER, defaultValue: 5 }, // minutes

    uploaded_by: { type: DataTypes.INTEGER },
    approved_by: { type: DataTypes.INTEGER },
    approved_at: { type: DataTypes.DATE }

}, {
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: false,
});

module.exports = Content;
