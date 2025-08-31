import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Habilitar CORS para permitir requisições do frontend
  app.enableCors({
    origin: true, // Permite qualquer origem
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Habilitar validação global
  app.useGlobalPipes(new ValidationPipe());

  // Escutar em todas as interfaces (0.0.0.0) para permitir acesso externo
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
  console.log(`Sistema Logístico Backend rodando na porta ${process.env.PORT ?? 3000}`);
}
bootstrap();

