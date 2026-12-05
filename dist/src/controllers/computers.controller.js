"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComputerController = void 0;
class ComputerController {
    static createComputer = (req, res) => {
        // TODO: llamar al servicio con req.body y responder 201 con el préstamo creado.
        res.status(501).json({
            success: false,
            message: 'El registro de usuarios todavía no está implementado.'
        });
    };
    static getComputerByFilter = (req, res) => {
        // TODO: tomar los filtros de req.query, llamar al servicio y responder con los resultados.
        res.status(501).json({
            success: false,
            message: 'La consulta del historial todavía no está implementada.'
        });
    };
    static getComputerById = (req, res) => {
        const { id } = req.params;
        // TODO: pasar id a la operación de consulta y responder con el préstamo encontrado.
        res.status(501).json({
            success: false,
            message: `La consulta del usuario ${id} todavía no está implementada.`
        });
    };
    static acceptComputerInventory = (req, res) => {
        const { id } = req.params;
        // TODO: pasar id a la operación de aceptación y responder con el resultado.
        res.status(501).json({
            success: false,
            message: `La aceptación del usuario ${id} todavía no está implementada.`
        });
    };
    static changeComputerStatus = (req, res) => {
        const { id } = req.params;
        res.status(501).json({
            success: false,
            message: `La aceptación del usuario ${id} todavía no está implementada.`
        });
    };
}
exports.ComputerController = ComputerController;
