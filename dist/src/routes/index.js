"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const users_routes_1 = __importDefault(require("./users.routes"));
const ambientes_routes_1 = __importDefault(require("./ambientes.routes"));
const equipamientos_routes_1 = __importDefault(require("./equipamientos.routes"));
const loan_routes_1 = __importDefault(require("./loan.routes"));
const router = (0, express_1.Router)();
router.use('/usuarios', users_routes_1.default); // /api/v1/usuarios
router.use('/ambientes', ambientes_routes_1.default); // /api/v1/ambientes
router.use('/equipos', equipamientos_routes_1.default); // /api/v1/equipos
router.use('/loans', loan_routes_1.default); // /api/v1/loans
exports.default = router;
