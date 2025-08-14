import { Component, OnInit, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../api.service';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, DragDropModule],
  template: `
  <div class="grid gap-4">
    <div class="card">
      <form class="grid md:grid-cols-4 gap-3" (ngSubmit)="create()">
        <input class="input" placeholder="Title" [(ngModel)]="form.title" name="title" required />
        <input class="input" placeholder="Description" [(ngModel)]="form.description" name="description" />
        <select class="input" [(ngModel)]="form.category" name="category">
          <option>Work</option><option>Personal</option><option>Other</option>
        </select>
        <button class="btn bg-green-600 text-white">Add</button>
      </form>
    </div>

    <div class="grid md:grid-cols-3 gap-4">
      <div class="card">
        <h3 class="font-semibold mb-2">To Do</h3>
        <div cdkDropList (cdkDropListDropped)="drop($event, 'todo')">
          <div *ngFor="let t of todo()" class="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 mb-2" cdkDrag>
            <div class="font-medium">{{t.title}}</div>
            <div class="text-xs opacity-70">{{t.category}} • {{t.status}}</div>
            <div class="mt-2 flex gap-2">
              <button class="badge bg-blue-600 text-white" (click)="advance(t, 'in-progress')">Start</button>
              <button class="badge bg-red-600 text-white" (click)="remove(t)">Delete</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="font-semibold mb-2">In Progress</h3>
        <div cdkDropList (cdkDropListDropped)="drop($event, 'in-progress')">
          <div *ngFor="let t of inProgress()" class="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 mb-2" cdkDrag>
            <div class="font-medium">{{t.title}}</div>
            <div class="text-xs opacity-70">{{t.category}} • {{t.status}}</div>
            <div class="mt-2 flex gap-2">
              <button class="badge bg-green-600 text-white" (click)="advance(t, 'done')">Done</button>
              <button class="badge bg-red-600 text-white" (click)="remove(t)">Delete</button>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <h3 class="font-semibold mb-2">Done</h3>
        <div cdkDropList (cdkDropListDropped)="drop($event, 'done')">
          <div *ngFor="let t of done()" class="p-3 rounded-xl bg-gray-100 dark:bg-slate-700 mb-2" cdkDrag>
            <div class="font-medium line-through">{{t.title}}</div>
            <div class="text-xs opacity-70">{{t.category}} • {{t.status}}</div>
            <div class="mt-2">
              <button class="badge bg-red-600 text-white" (click)="remove(t)">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <button class="btn bg-slate-700 text-white" (click)="loadAudit()">View Audit Log (Owner/Admin)</button>
      <pre class="mt-3 text-xs whitespace-pre-wrap max-h-64 overflow-auto">{{ audit() }}</pre>
    </div>
  </div>
  `
})
export class TasksComponent implements OnInit {
  items = signal<any[]>([]);
  audit = signal<string>('');
  form: any = { title: '', description: '', category: 'Work' };

  todo = computed(() => this.items().filter(i => i.status === 'todo'));
  inProgress = computed(() => this.items().filter(i => i.status === 'in-progress'));
  done = computed(() => this.items().filter(i => i.status === 'done'));

  constructor(private api: ApiService) {}

  ngOnInit() { this.load(); }

  load() {
    this.api.listTasks().subscribe(res => this.items.set(res));
  }

  create() {
    this.api.createTask(this.form).subscribe(() => { this.form = { title: '', description: '', category: 'Work' }; this.load(); });
  }

  advance(t: any, status: string) {
    this.api.updateTask(t.id, { status }).subscribe(() => this.load());
  }

  remove(t: any) {
    this.api.deleteTask(t.id).subscribe(() => this.load());
  }

  drop(ev: CdkDragDrop<any[]>, status: string) {
    const list = this.items();
    moveItemInArray(list, ev.previousIndex, ev.currentIndex);
    this.items.set(list);
    const item = (ev.item.data ?? this.todo()[ev.currentIndex]) || list[ev.currentIndex];
    if (item && item.status !== status) this.advance(item, status);
  }

  loadAudit() {
    this.api.auditLog().subscribe({
      next: (txt) => this.audit.set(txt),
      error: (err) => this.audit.set(err.error?.message ?? 'Forbidden')
    });
  }
}
