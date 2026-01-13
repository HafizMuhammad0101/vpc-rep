import { Sequelize } from "sequelize";

const sequelize = new Sequelize(process.env.DATABASE_URL, {
    dialect: "postgres",
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    logging: false,
})

export const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log("Database connection has been established successfully.");
    } catch (error) {
        console.error("Unable to connect to the database:", error);
        throw error;
    }
};

export const syncDatabase = async (alter = true) => {
    try {
        await testConnection();
        await sequelize.sync({ alter: true });
        console.log("Database models synchronized successfully.");
    } catch (error) {
        console.error("Error synchronizing database:", error);
        throw error;
    }
};

export default sequelize;