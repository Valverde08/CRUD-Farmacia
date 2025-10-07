import {
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Body,
  Post,
  Put,
  Delete,
} from '@nestjs/common';

import { Produto } from '../entities/produto.entity';
import { ProdutoService } from '../services/produto.service';

@Controller('/categorias')
export class ProdutoController {
  constructor(private readonly produtoServico: ProdutoService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll(): Promise<Produto[]> {
    return this.produtoServico.findAll();
  }

  @Get('/:id')
  @HttpCode(HttpStatus.OK)
  findById(@Param('id', ParseIntPipe) id: number): Promise<Produto> {
    return this.produtoServico.findById(id);
  }

  @Get('nome/:nome')
  @HttpCode(HttpStatus.OK)
  findAllByMarca(@Param('marca') marca: string): Promise<Produto[]> {
    return this.produtoServico.findAllNomes(marca);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() produto: Produto): Promise<Produto> {
    return this.produtoServico.create(produto);
  }

  @Put()
  @HttpCode(HttpStatus.CREATED)
  update(@Body() produto: Produto): Promise<Produto> {
    return this.produtoServico.update(produto);
  }

  @Delete('/:id')
  @HttpCode(HttpStatus.NO_CONTENT)
  delete(@Param('id', ParseIntPipe) id: number) {
    return this.produtoServico.delete(id);
  }
}
