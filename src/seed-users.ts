import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { UsersService } from './users/users.service';

async function seedUsers() {
  const app = await NestFactory.createApplicationContext(AppModule);
  const usersService = app.get(UsersService);

  try {
    // Criar usuário administrador de teste
    const adminUser = await usersService.create(
      'admin@lhlcomex.com',
      'admin123',
      'Administrador LHL'
    );
    console.log('Usuário administrador criado:', adminUser.email);

    // Criar usuário comum de teste
    const normalUser = await usersService.create(
      'usuario@lhlcomex.com',
      'usuario123',
      'Usuário Teste'
    );
    console.log('Usuário comum criado:', normalUser.email);

    console.log('Seed de usuários concluído com sucesso!');
  } catch (error) {
    console.error('Erro ao executar seed de usuários:', error);
  } finally {
    await app.close();
  }
}

seedUsers();

