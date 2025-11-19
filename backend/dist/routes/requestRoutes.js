"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const requestController_1 = require("../controller/requestController");
const router = (0, express_1.Router)();
router.post('/request', requestController_1.makeRequest);
router.get('/history', requestController_1.getHistory);
exports.default = router;
