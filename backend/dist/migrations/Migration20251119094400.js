"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Migration20251119094400 = void 0;
const migrations_1 = require("@mikro-orm/migrations");
class Migration20251119094400 extends migrations_1.Migration {
    async up() {
        this.addSql(`alter table "request_history" alter column "headers" type jsonb using ("headers"::jsonb);`);
        this.addSql(`alter table "request_history" alter column "headers" drop not null;`);
        this.addSql(`alter table "request_history" alter column "body" type text using ("body"::text);`);
        this.addSql(`alter table "request_history" alter column "body" drop not null;`);
    }
    async down() {
        this.addSql(`alter table "request_history" alter column "headers" type jsonb using ("headers"::jsonb);`);
        this.addSql(`alter table "request_history" alter column "headers" set not null;`);
        this.addSql(`alter table "request_history" alter column "body" type text using ("body"::text);`);
        this.addSql(`alter table "request_history" alter column "body" set not null;`);
    }
}
exports.Migration20251119094400 = Migration20251119094400;
