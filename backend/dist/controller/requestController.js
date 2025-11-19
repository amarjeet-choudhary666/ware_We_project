"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHistory = exports.makeRequest = void 0;
const axios_1 = __importDefault(require("axios"));
const db_1 = require("../db");
const RequestHistory_1 = require("../models/RequestHistory");
const makeRequest = async (req, res) => {
    const { method, url, headers, body } = req.body;
    const orm = await (0, db_1.initORM)();
    const em = orm.em.fork();
    try {
        const axiosConfig = {
            method: method,
            url: url,
            headers: headers || {},
            data: body,
        };
        const response = await (0, axios_1.default)(axiosConfig);
        const history = new RequestHistory_1.RequestHistory();
        history.method = method;
        history.url = url;
        history.headers = headers;
        history.body = body;
        history.response = JSON.stringify(response.data);
        history.statusCode = response.status;
        await em.persistAndFlush(history);
        res.json({
            status: response.status,
            data: response.data,
            historyId: history.id,
        });
    }
    catch (error) {
        const history = new RequestHistory_1.RequestHistory();
        history.method = method;
        history.url = url;
        history.headers = headers;
        history.body = body;
        history.response = error.message || 'Error';
        history.statusCode = error.response?.status || 500;
        await em.persistAndFlush(history);
        res.status(500).json({
            error: error.message,
            historyId: history.id,
        });
    }
};
exports.makeRequest = makeRequest;
const getHistory = async (req, res) => {
    const orm = await (0, db_1.initORM)();
    const em = orm.em.fork();
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const [histories, total] = await em.findAndCount(RequestHistory_1.RequestHistory, {}, {
        limit,
        offset,
        orderBy: { timestamp: 'DESC' },
    });
    res.json({
        data: histories,
        pagination: {
            page,
            limit,
            total,
            pages: Math.ceil(total / limit),
        },
    });
};
exports.getHistory = getHistory;
