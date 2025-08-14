import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const API = 'http://localhost:3333';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor(private http: HttpClient) {}

  login(email: string, password: string) {
    return this.http.post<{ token: string }>(`${API}/auth/login`, { email, password });
  }

  listTasks(status?: string) {
    const params: any = status ? { status } : {};
    return this.http.get<any[]>(`${API}/tasks`, { params });
  }

  createTask(dto: any) {
    return this.http.post(`${API}/tasks`, dto);
  }

  updateTask(id: number, dto: any) {
    return this.http.put(`${API}/tasks/${id}`, dto);
  }

  deleteTask(id: number) {
    return this.http.delete(`${API}/tasks/${id}`);
  }

  auditLog() {
    return this.http.get(`${API}/audit-log`, { responseType: 'text' });
  }
}
