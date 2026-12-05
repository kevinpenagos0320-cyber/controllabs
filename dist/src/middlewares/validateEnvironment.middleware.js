"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateEnvironmentPayload = void 0;
const isCreateEnvironmentDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const environment = value;
    return (typeof environment.marca === 'string' && environment.marca.trim() !== '' &&
        typeof environment.serie === 'string' && environment.serie.trim() !== '' &&
        typeof environment.estado === 'string' && environment.estado.trim() !== '');
};
const validateEnvironmentPayload = (req, res, next) => {
    const body = req.body;
    if (!isCreateEnvironmentDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del equipo inválidos.'
        });
        return;
    }
    next();
};
exports.validateEnvironmentPayload = validateEnvironmentPayload;
