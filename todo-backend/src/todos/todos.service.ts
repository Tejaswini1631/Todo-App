
import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Todo } from './entities/todo.entity.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';

@Injectable()
export class TodosService {
  constructor(
    @InjectRepository(Todo)
    private readonly todoRepository: Repository<Todo>,
  ) {}

  // Get all Todos with pagination and filtering
  async findAll(
    page: number,
    limit: number,
    completed?: string,
    userId?: number,
  ) {
    const query = this.todoRepository
      .createQueryBuilder('todo')
      .leftJoin('todo.user', 'user');

    if (userId !== undefined) {
      query.andWhere('user.id = :userId', { userId });
    }

    if (completed === 'true') {
      query.andWhere('todo.completed = :completed', {
        completed: true,
      });
    } else if (completed === 'false') {
      query.andWhere('todo.completed = :completed', {
        completed: false,
      });
    }

    const [data, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  // Create a new Todo
  async create(todo: CreateTodoDto, userId: number) {
    const newTodo = this.todoRepository.create({
      title: todo.title,
      description: todo.description ?? null,
      completed: todo.completed ?? false,
      user: { id: userId },
    });

    return await this.todoRepository.save(newTodo);
  }

  // Get one Todo by ID
  async findOne(id: number, userId: number) {
    const todo = await this.todoRepository
      .createQueryBuilder('todo')
      .leftJoin('todo.user', 'user')
      .where('todo.id = :id', { id })
      .andWhere('user.id = :userId', { userId })
      .getOne();

    if (!todo) {
      throw new NotFoundException(
        `Todo with ID ${id} not found`,
      );
    }

    return todo;
  }

  // Update an existing Todo
  async update(
    id: number,
    updatedData: UpdateTodoDto,
    userId: number,
  ) {
    const todo = await this.findOne(id, userId);

    Object.assign(todo, updatedData);

    return await this.todoRepository.save(todo);
  }

  // Delete a Todo
  async remove(id: number, userId: number) {
    const todo = await this.findOne(id, userId);

    await this.todoRepository.remove(todo);

    return todo;
  }
}
