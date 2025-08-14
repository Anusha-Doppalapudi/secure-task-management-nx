import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm';

@Entity()
export class Organization {
  @PrimaryGeneratedColumn() id!: number;
  @Column({ unique: true }) name!: string;
  @Column({ nullable: true }) parentId?: number | null;
}

@Entity()
@Index(['email'], { unique: true })
export class User {
  @PrimaryGeneratedColumn() id!: number;
  @Column() email!: string;
  @Column() passwordHash!: string;
  @Column({ type: 'text' }) role!: 'Owner' | 'Admin' | 'Viewer';
  @ManyToOne(() => Organization, { eager: true }) org!: Organization;
  @Column() orgId!: number;
}

@Entity()
export class Task {
  @PrimaryGeneratedColumn() id!: number;
  @Column() title!: string;
  @Column({ nullable: true }) description?: string;
  @Column({ default: 'Other' }) category!: 'Work'|'Personal'|'Other';
  @Column({ default: 'todo' }) status!: 'todo'|'in-progress'|'done';
  @Column() ownerId!: number;
  @Column() orgId!: number;
  @CreateDateColumn() createdAt!: Date;
  @UpdateDateColumn() updatedAt!: Date;
}
