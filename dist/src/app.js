"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const index_1 = __importDefault(require("./routes/index"));
const errorHandler_middleware_1 = require("./middlewares/errorHandler.middleware");
const logger_middleware_1 = require("./middlewares/logger.middleware");
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(logger_middleware_1.requestLogger);
app.use(express_1.default.json());
// Health Check Endpoint
app.get('/api/v1/health', (req, res) => {
    res.status(200).json({
        status: 'success',
        message: 'ControlLabs API operando correctamente',
        timestamp: new Date().toISOString()
    });
});
app.use('/api/v1', index_1.default);
app.use((_req, res) => {
    res.status(404).json({ success: false, error: 'Ruta no encontrada.' });
});
app.use(errorHandler_middleware_1.globalErrorHandler);
exports.default = app;
