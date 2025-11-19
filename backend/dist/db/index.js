"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.initORM = initORM;
const core_1 = require("@mikro-orm/core");
const mikro_orm_config_1 = __importDefault(require("../mikro-orm.config"));
let orm;
async function initORM() {
    if (!orm) {
        console.log('Initializing MikroORM...');
        try {
            orm = await core_1.MikroORM.init(mikro_orm_config_1.default);
            console.log('MikroORM initialized successfully');
        }
        catch (error) {
            console.error('Failed to initialize MikroORM:', error);
            throw error;
        }
    }
    return orm;
}
