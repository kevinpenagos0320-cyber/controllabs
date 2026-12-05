
import { PrismaClient } from '../../generated/prisma/client';
import { ICreateLoanDTO } from '../dtos/loan.dto';
import { DomainError } from '../errors/domain.errors';
import {
  Loan,
  LoanFilters,
  LoanRepository,
  LoanStatus
} from './loan.repository';

type PrismaLoan = NonNullable<
  Awaited<ReturnType<PrismaClient['loans']['findFirst']>>
>;

const toLoanStatus = (value: string): LoanStatus => {
  if (
    value === 'PENDIENTE_APROBACION' ||
    value === 'APROBADO_Y_FIRMADO'
  ) {
    return value;
  }

  throw new Error(
    `Estado de préstamo no reconocido en la base de datos: ${value}`
  );
};

const toBigIntId = (id: string): bigint => {
  if (!/^[1-9]\d*$/.test(id)) {
    throw new DomainError(
      'VALIDATION_ERROR',
      'El identificador del préstamo no es válido.'
    );
  }

  return BigInt(id);
};

const isPrismaError = (
  error: unknown,
  code: string
): boolean => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'code' in error &&
    error.code === code
  );
};

export class PrismaLoanRepository implements LoanRepository {
  constructor(private readonly database: PrismaClient) {}

  public async create(input: ICreateLoanDTO): Promise<Loan> {
    try {
      const loan = await this.database.loans.create({
        data: {
          room_id: input.roomId,
          instructor_id: input.instructorId,
          guarda_id: input.guardaId,
          numero_pc: input.numeroPc
        }
      });

      return this.toDomain(loan);
    } catch (error) {
      if (isPrismaError(error, 'P2003')) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'La sala, el instructor o el guarda indicados no existen.'
        );
      }

      if (isPrismaError(error, 'P2004')) {
        throw new DomainError(
          'VALIDATION_ERROR',
          'Los datos del préstamo incumplen una restricción de la base de datos.'
        );
      }

      throw error;
    }
  }

  public async findAll(filters: LoanFilters = {}): Promise<Loan[]> {
    const loans = await this.database.loans.findMany({
      where: {
        ...(filters.roomId
          ? { room_id: filters.roomId }
          : {})
      },
      orderBy: {
        created_at: 'desc'
      }
    });

    return loans.map((loan) => this.toDomain(loan));
  }

  public async findById(id: string): Promise<Loan | null> {
    const loan = await this.database.loans.findUnique({
      where: {
        id: toBigIntId(id)
      }
    });

    return loan ? this.toDomain(loan) : null;
  }

  public async updateStatus(
    id: string,
    expectedStatus: LoanStatus,
    status: LoanStatus
  ): Promise<Loan | null> {
    const result = await this.database.loans.updateMany({
      where: {
        id: toBigIntId(id),
        estado: expectedStatus
      },
      data: {
        estado: status,
        accepted_at:
          status === 'APROBADO_Y_FIRMADO'
            ? new Date()
            : null
      }
    });

    if (result.count === 0) {
      return null;
    }

    return this.findById(id);
  }

  private toDomain(loan: PrismaLoan): Loan {
    return {
      id: loan.id.toString(),
      roomId: loan.room_id,
      instructorId: loan.instructor_id,
      guardaId: loan.guarda_id,
      numeroPc: loan.numero_pc,
      estado: toLoanStatus(loan.estado),
      createdAt: loan.created_at.toISOString(),
      acceptedAt: loan.accepted_at?.toISOString() ?? null
    };
  }
}
