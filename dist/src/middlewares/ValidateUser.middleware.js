"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateUserPayload = void 0;
const isCreateUserDTO = (value) => {
    if (typeof value !== 'object' || value === null || Array.isArray(value)) {
        return false;
    }
    const user = value;
    return (typeof user.id === 'number' && Number.isInteger(user.id) &&
        typeof user.email === 'string' && user.email.trim() !== '' &&
        typeof user.nombre === 'string' && user.nombre.trim() !== '' &&
        typeof user.rol === 'string' && user.rol.trim() !== '' &&
        typeof user.activo === 'string' && user.activo.trim() !== '');
};
const validateUserPayload = (req, res, next) => {
    const body = req.body;
    if (!isCreateUserDTO(body)) {
        res.status(400).json({
            success: false,
            error: 'Datos del usuario inválidos.'
        });
        return;
    }
    next();
};
exports.validateUserPayload = validateUserPayload;
