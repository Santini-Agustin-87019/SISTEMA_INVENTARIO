import { Sequelize } from 'sequelize';

// Configuración de la base de datos SQLite
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: './.data/pymes.db', // Ruta al archivo de la base de datos
    define: {
        freezeTableName: true, // Evita que pluralice los nombres de las tablas
        timestamps: false, // No crea campos de fecha de creación/modificación
    },
});

export default sequelize;