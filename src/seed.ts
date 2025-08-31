import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { OperacoesService } from './operacoes/operacoes.service';

async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const operacoesService = app.get(OperacoesService);

  const operacoesExemplo = [
    {
      cliente: 'ESCOLHA TRANSPORTES',
      transportadora: 'ALIANÇA NAVEGAÇÃO',
      container: '2ALC898609A',
      tipo: '40"',
      status: 'Em Trânsito',
      valor: 8384.02,
      data: '2022-12-20',
      origem: 'Santos/SP',
      destino: 'São Paulo/SP'
    },
    {
      cliente: 'VIA SANTOS',
      transportadora: 'DH',
      container: 'ZIMUSNT8069095',
      tipo: '40"',
      status: 'Entregue',
      valor: 6977.82,
      data: '2022-12-21',
      origem: 'Rio de Janeiro/RJ',
      destino: 'Belo Horizonte/MG'
    },
    {
      cliente: 'COPLANA',
      transportadora: 'COPLANA',
      container: '223170214',
      tipo: '40"',
      status: 'Aguardando',
      valor: 16710.00,
      data: '2022-12-22',
      origem: 'Paranaguá/PR',
      destino: 'Curitiba/PR'
    },
    {
      cliente: 'LOGÍSTICA BRASIL',
      transportadora: 'TRANSPORTES UNIÃO',
      container: 'LB2023001',
      tipo: '20"',
      status: 'Em Trânsito',
      valor: 4500.00,
      data: '2023-01-15',
      origem: 'Vitória/ES',
      destino: 'Rio de Janeiro/RJ'
    },
    {
      cliente: 'COMEX SOLUTIONS',
      transportadora: 'MARÍTIMA EXPRESS',
      container: 'CS2023002',
      tipo: '40" HC',
      status: 'Entregue',
      valor: 12300.50,
      data: '2023-01-20',
      origem: 'Itajaí/SC',
      destino: 'Florianópolis/SC'
    }
  ];

  try {
    for (const operacao of operacoesExemplo) {
      await operacoesService.create(operacao);
      console.log(`Operação criada: ${operacao.cliente} - ${operacao.container}`);
    }
    console.log('Seed concluído com sucesso!');
  } catch (error) {
    console.error('Erro ao executar seed:', error);
  } finally {
    await app.close();
  }
}

seed();

