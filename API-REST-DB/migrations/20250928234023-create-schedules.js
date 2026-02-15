"use strict";

module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable("Schedules", {
			id: {
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
				type: Sequelize.INTEGER,
			},
			employeeId: {
				type: Sequelize.INTEGER,
				allowNull: false,
				references: {
					model: "Employees",
					key: "id",
				},
			},
			date: {
				type: Sequelize.DATEONLY,
				allowNull: false,
			},
			startTime: {
				type: Sequelize.TIME,
				allowNull: false,
			},
			endTime: {
				type: Sequelize.TIME,
				allowNull: false,
			},
			createdAt: {
				allowNull: false,
				type: Sequelize.DATE,
				defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
			},
			updatedAt: {
				allowNull: false,
				type: Sequelize.DATE,
				defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"),
			},
		});
	},
	async down(queryInterface, Sequelize) {
		await queryInterface.dropTable("Schedules");
	},
};
