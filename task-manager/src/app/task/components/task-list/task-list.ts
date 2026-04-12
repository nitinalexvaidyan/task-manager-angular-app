import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './../../models/task.model';
import { TaskItem } from '../task-item/task-item';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { retry } from 'rxjs/operators';
import { NotificationService } from '../../../core/services/notification';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule, TaskItem, CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  // ___ class variables ___
  newTaskTitle: string = '';
  newTaskStatus: boolean = true;
  newTaskDesc: string = '';

  tasks: Task[] = [];
  loading: boolean = false;
  error: string | null = null;

  private notificationService = inject(NotificationService);

  // ___ Initialisation of component ___
  constructor(private taskService: TaskService) {
    console.log('task-list component constructor initialised ...');
  }

  ngOnInit(): void {
    console.log('TaskListComponent ngoninit initialized');
    this.loadTasks();
  }

  // ___ Class methods ___
  addTask() {
    if (this.newTaskTitle) {
      const newTask: Task = {
        id: this.tasks.length + 1, // backend will assign
        title: this.newTaskTitle,
        description: this.newTaskDesc || 'New task',
        completed: this.newTaskStatus,
        createdAt: new Date(),
      };

      this.taskService.createTask(newTask).subscribe({
        next: () => {
          this.notificationService.notify('Task created successfully ✅');
          this.loadTasks(); // reload from API
          this.newTaskTitle = '';
          this.newTaskDesc = '';
        },
        error: (err) => {
          console.error(err);
        },
      });
    }
  }

  loadTasks() {
    this.loading = true;
    this.error = null;

    this.taskService
      .getTasks()
      .pipe(retry(3)) // retry logic
      .subscribe({
        next: (data) => {
          this.tasks = data;
          this.loading = false;
          this.notificationService.notify('Task fetched successfully ✅');
        },
        error: (err) => {
          console.error(err);
          this.error = 'Failed to load tasks';
          this.loading = false;
        },
      });
  }

  onDeleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.loadTasks();
    });
  }
}
