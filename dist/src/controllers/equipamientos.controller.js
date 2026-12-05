"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EquipmentController = void 0;
const equipamientos_service_1 = require("../services/equipamientos.service");
const app_error_1 = require("../utils/app-error");
const validators_1 = require("../utils/validators");
class EquipmentController {
    static createEquipment = (req, res) => {
        const item = equipamientos_service_1.EquipmentService.create((0, validators_1.asBody)(req.body));
        res.status(201).json({ success: true, data: item });
    };
    /** GET /equipos o GET /equipos?ambienteId=<id> */
    static getEquipment = (req, res) => {
        const { ambienteId } = req.query;
        if (ambienteId !== undefined && typeof ambienteId !== 'string') {
            throw app_error_1.AppError.badRequest('El parámetro "ambienteId" debe ser un único texto.');
        }
        const items = equipamientos_service_1.EquipmentService.getAll(ambienteId);
        res.status(200).json({ success: true, count: items.length, data: items });
    };
    static updateEquipment = (req, res) => {
        const item = equipamientos_service_1.EquipmentService.update(String(req.params.id), (0, validators_1.asBody)(req.body));
        res.status(200).json({ success: true, data: item });
    };
}
exports.EquipmentController = EquipmentController;
