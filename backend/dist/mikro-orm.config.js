"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const postgresql_1 = require("@mikro-orm/postgresql");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const config = {
    entities: ['dist/models/*.js'],
    entitiesTs: ['src/models/*.ts'],
    dbName: 'neondb',
    driver: postgresql_1.PostgreSqlDriver,
    clientUrl: process.env.DATABASE_URL,
    driverOptions: {
        connection: {
            ssl: { rejectUnauthorized: false },
        },
    },
    migrations: {
        path: 'dist/migrations',
        pathTs: 'src/migrations',
    },
};
exports.default = config;
