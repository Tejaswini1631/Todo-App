
import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  ParseIntPipe,
  Query,
  UseGuards,
  UseInterceptors,
  UseFilters,
  Req,
} from '@nestjs/common';

import { TodosService } from './todos.service.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';

import { JwtAuthGuard } from '../users/guards/jwt-auth.guard.js';
import type { AuthenticatedRequest } from '../users/guards/jwt-auth.guard.js';

import { LoggingInterceptor } from './logging/logging.interceptor.js';
import { HttpExceptionFilter } from './http-exception/http-exception.filter.js';

import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';

@ApiTags('Todos')
@UseFilters(HttpExceptionFilter)
@UseInterceptors(LoggingInterceptor)
@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('todos')
export class TodosController {
  constructor(
    private readonly todosService: TodosService,
  ) {}

  @Get()
  @ApiOperation({ summary: 'Get all todos' })
  @ApiResponse({
    status: 200,
    description: 'Todos retrieved successfully',
  })
  findAll(
    @Query('page') page: string,
    @Query('limit') limit: string,
    @Query('completed') completed: string,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.todosService.findAll(
      Number(page) || 1,
      Number(limit) || 5,
      completed,
      req.user.userId,
    );
  }

  @Post()
  @ApiOperation({ summary: 'Create a new todo' })
  @ApiResponse({
    status: 201,
    description: 'Todo created successfully',
  })
  create(
    @Body() todo: CreateTodoDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.todosService.create(
      todo,
      req.user.userId,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get todo by ID' })
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.todosService.findOne(
      id,
      req.user.userId,
    );
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a todo' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() updatedData: UpdateTodoDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.todosService.update(
      id,
      updatedData,
      req.user.userId,
    );
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a todo' })
  remove(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.todosService.remove(
      id,
      req.user.userId,
    );
  }
}
