"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const environment_controller_1 = require("../controllers/environment.controller");
const router = (0, express_1.Router)();
router.post('/', environment_controller_1.EnviromentController.createEquipment);
router.get('/', environment_controller_1.EnviromentController.getEquipment);
router.patch('/:id', environment_controller_1.EnviromentController.updateEquipment);
exports.default = router;
