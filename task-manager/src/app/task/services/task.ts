import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { environment } from '../../../environments/environment';
import { shareReplay, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private apiUrl = `${environment.apiUrl}/tasks`;
  private tasks$!: Observable<Task[]>;

  constructor(private http: HttpClient) {
    console.log('task service initialised...');
  }

  // ✅ 3.5 Get All Tasks
  getTasks(): Observable<Task[]> {
    if (!this.tasks$) {
      this.tasks$ = this.http.get<Task[]>(this.apiUrl).pipe(
        shareReplay(1), // 🔥 cache last value
      );
    }
    return this.tasks$;
  }

  // ✅ 3.6 Get Single Task
  getTask(id: number): Observable<Task> {
    return this.http.get<Task>(`${this.apiUrl}/${id}`);
  }

  // ✅ 3.7 Create Task
  createTask(task: Task): Observable<Task> {
    return this.http.post<Task>(this.apiUrl, task).pipe(
      tap(() => {
        this.tasks$ = undefined!; // 🔥 reset cache
      }),
    );
  }

  // ✅ 3.8 Update Task
  updateTask(id: number, task: Task): Observable<Task> {
    return this.http.put<Task>(`${this.apiUrl}/${id}`, task).pipe(
      tap(() => {
        this.tasks$ = undefined!;
      }),
    );
  }

  // ✅ 3.9 Delete Task
  deleteTask(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      tap(() => {
        this.tasks$ = undefined!;
      }),
    );
  }

  // ✅ Search Task
  searchTasks(term: string) {
    return this.http.get<any[]>(`${this.apiUrl}?title=${term}`);
  }
}
