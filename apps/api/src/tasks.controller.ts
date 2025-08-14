import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards, UseInterceptors } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities';
import { CreateTaskDto, UpdateTaskDto } from '@stm/data';
import { RequirePermission, CurrentUser } from '@stm/auth';
import { RbacGuard } from '@stm/auth';
import { AuditInterceptor } from './audit.interceptor';
import { AuthGuard } from '@nestjs/passport';

@Controller('tasks')
@UseGuards(AuthGuard('jwt'), RbacGuard)
@UseInterceptors(AuditInterceptor)
export class TasksController {
  constructor(@InjectRepository(Task) private tasks: Repository<Task>) {}

  @Post()
  @RequirePermission('task:create')
  async create(@CurrentUser() user: any, @Body() dto: CreateTaskDto) {
    const task = this.tasks.create({
      title: dto.title,
      description: dto.description,
      category: dto.category ?? 'Other',
      status: dto.status ?? 'todo',
      ownerId: user.id,
      orgId: user.orgId
    });
    return await this.tasks.save(task);
  }

  @Get()
  @RequirePermission('task:read')
  async list(@CurrentUser() user: any, @Query('status') status?: string) {
    const where: any = { orgId: user.orgId };
    if (status) where.status = status;
    return await this.tasks.find({ where, order: { updatedAt: 'DESC' } });
  }

  @Put(':id')
  @RequirePermission('task:update')
  async update(@CurrentUser() user: any, @Param('id') id: string, @Body() dto: UpdateTaskDto) {
    const task = await this.tasks.findOne({ where: { id: Number(id), orgId: user.orgId } });
    if (!task) return { message: 'Not found' };
    Object.assign(task, dto);
    return await this.tasks.save(task);
  }

  @Delete(':id')
  @RequirePermission('task:delete')
  async remove(@CurrentUser() user: any, @Param('id') id: string) {
    const task = await this.tasks.findOne({ where: { id: Number(id), orgId: user.orgId } });
    if (!task) return { message: 'Not found' };
    await this.tasks.remove(task);
    return { ok: true };
  }
}
