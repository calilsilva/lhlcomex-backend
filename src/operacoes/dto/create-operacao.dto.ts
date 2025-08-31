import { IsString, IsNotEmpty, IsNumber, IsDateString, IsOptional } from 'class-validator';

export class CreateOperacaoDto {
  @IsString()
  @IsNotEmpty()
  cliente: string;

  @IsString()
  @IsNotEmpty()
  transportadora: string;

  @IsString()
  @IsNotEmpty()
  container: string;

  @IsString()
  @IsNotEmpty()
  tipo: string;

  @IsString()
  @IsNotEmpty()
  status: string;

  @IsNumber()
  valor: number;

  @IsDateString()
  data: string;

  @IsString()
  @IsOptional()
  origem?: string;

  @IsString()
  @IsOptional()
  destino?: string;
}

