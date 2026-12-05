"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.InMemoryLoanRepository = void 0;
class InMemoryLoanRepository {
    findAll(filters) {
        throw new Error("Method not implemented.");
    }
    findById(id) {
        throw new Error("Method not implemented.");
    }
    updateStatus(id, expectedStatus, status) {
        throw new Error("Method not implemented.");
    }
    loans = new Map();
    nextId = 1;
    async create(input) {
        const loan = {
            ...input,
            id: this.nextId++,
            estado: 'PENDIENTE_APROBACION',
            createdAt: new Date().toISOString(),
            acceptedAt: null
        };
        this.loans.set(loan.id, loan);
        return { ...loan };
    }
}
exports.InMemoryLoanRepository = InMemoryLoanRepository;
