"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitialMigration = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class InitialMigration extends migrations_1.Migration {
    async up() {
        this.addSql('create table "request_history" ("id" serial primary key, "method" varchar(255) not null, "url" varchar(255) not null, "headers" jsonb null, "body" text null, "response" text not null, "status_code" int not null, "timestamp" timestamptz(0) not null);');
    }
}
exports.InitialMigration = InitialMigration;
