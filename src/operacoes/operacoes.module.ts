import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OperacoesController } from './operacoes.controller';
import { OperacoesService } from './operacoes.service';
import { Operacao } from './operacao.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Operacao])],
  controllers: [OperacoesController],
  providers: [OperacoesService],
  exports: [OperacoesService]
})
export class OperacoesModule {}
