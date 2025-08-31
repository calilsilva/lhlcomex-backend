import { 
  Controller, 
  Get, 
  Post, 
  Body, 
  Patch, 
  Param, 
  Delete, 
  Query,
  ParseIntPipe
} from '@nestjs/common';
import { OperacoesService } from './operacoes.service';
import { CreateOperacaoDto } from './dto/create-operacao.dto';
import { UpdateOperacaoDto } from './dto/update-operacao.dto';

@Controller('operacoes')
export class OperacoesController {
  constructor(private readonly operacoesService: OperacoesService) {}

  @Post()
  create(@Body() createOperacaoDto: CreateOperacaoDto) {
    return this.operacoesService.create(createOperacaoDto);
  }

  @Get()
  findAll(@Query('status') status?: string, @Query('cliente') cliente?: string) {
    if (status) {
      return this.operacoesService.findByStatus(status);
    }
    if (cliente) {
      return this.operacoesService.findByCliente(cliente);
    }
    return this.operacoesService.findAll();
  }

  @Get('statistics')
  getStatistics() {
    return this.operacoesService.getStatistics();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.operacoesService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number, 
    @Body() updateOperacaoDto: UpdateOperacaoDto
  ) {
    return this.operacoesService.update(id, updateOperacaoDto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.operacoesService.remove(id);
  }
}
