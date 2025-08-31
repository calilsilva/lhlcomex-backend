import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Operacao } from './operacao.entity';
import { CreateOperacaoDto } from './dto/create-operacao.dto';
import { UpdateOperacaoDto } from './dto/update-operacao.dto';

@Injectable()
export class OperacoesService {
  constructor(
    @InjectRepository(Operacao)
    private operacoesRepository: Repository<Operacao>,
  ) {}

  async create(createOperacaoDto: CreateOperacaoDto): Promise<Operacao> {
    const operacao = this.operacoesRepository.create(createOperacaoDto);
    return await this.operacoesRepository.save(operacao);
  }

  async findAll(): Promise<Operacao[]> {
    return await this.operacoesRepository.find({
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Operacao> {
    const operacao = await this.operacoesRepository.findOne({ where: { id } });
    if (!operacao) {
      throw new NotFoundException(`Operação com ID ${id} não encontrada`);
    }
    return operacao;
  }

  async update(id: number, updateOperacaoDto: UpdateOperacaoDto): Promise<Operacao> {
    const operacao = await this.findOne(id);
    Object.assign(operacao, updateOperacaoDto);
    return await this.operacoesRepository.save(operacao);
  }

  async remove(id: number): Promise<void> {
    const operacao = await this.findOne(id);
    await this.operacoesRepository.remove(operacao);
  }

  async findByStatus(status: string): Promise<Operacao[]> {
    return await this.operacoesRepository.find({
      where: { status },
      order: { createdAt: 'DESC' },
    });
  }

  async findByCliente(cliente: string): Promise<Operacao[]> {
    return await this.operacoesRepository.find({
      where: { cliente },
      order: { createdAt: 'DESC' },
    });
  }

  async getStatistics() {
    const total = await this.operacoesRepository.count();
    const emTransito = await this.operacoesRepository.count({ where: { status: 'Em Trânsito' } });
    const entregue = await this.operacoesRepository.count({ where: { status: 'Entregue' } });
    const aguardando = await this.operacoesRepository.count({ where: { status: 'Aguardando' } });

    const receitaResult = await this.operacoesRepository
      .createQueryBuilder('operacao')
      .select('SUM(operacao.valor)', 'total')
      .getRawOne();

    const receita = parseFloat(receitaResult.total) || 0;

    return {
      totalOperacoes: total,
      receita,
      status: {
        emTransito,
        entregue,
        aguardando,
      },
    };
  }
}
