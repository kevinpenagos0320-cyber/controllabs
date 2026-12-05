"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoanService = void 0;
const domain_errors_1 = require("../errors/domain.errors");
class LoanService {
    loanRepository;
    constructor(loanRepository) {
        this.loanRepository = loanRepository;
    }
    createLoan(input) {
        return this.loanRepository.create(input);
    }
    getLoans(filters = {}) {
        return this.loanRepository.findAll(filters);
    }
    async getLoanDetail(id) {
        const loan = await this.loanRepository.findById(id);
        if (!loan) {
            throw new domain_errors_1.DomainError('NOT_FOUND', `No existe un préstamo con identificador ${id}.`);
        }
        return loan;
    }
    async acceptLoan(id) {
        const updated = await this.loanRepository.updateStatus(id, 'PENDIENTE_APROBACION', 'APROBADO_Y_FIRMADO');
        if (updated) {
            return updated;
        }
        const current = await this.loanRepository.findById(id);
        if (!current) {
            throw new domain_errors_1.DomainError('NOT_FOUND', 'No existe el préstamo.');
        }
        throw new domain_errors_1.DomainError('CONFLICT', 'El préstamo ya fue aceptado.');
    }
}
exports.LoanService = LoanService;
