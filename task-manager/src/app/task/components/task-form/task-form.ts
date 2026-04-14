import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TaskService } from '../../services/task';
import { Router } from '@angular/router';
import { Task } from '../../../task/models/task.model';
import { NotificationService } from '../../../core/services/notification';
import { Store } from '@ngrx/store';
import * as TaskActions from '../../../store/tasks/task.actions';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './task-form.html',
})
export class TaskFormComponent {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private router = inject(Router);
  private notificationService = inject(NotificationService);
  private store = inject(Store);

  newTaskTitle: string = '';
  newTaskStatus: boolean = true;
  newTaskDesc: string = '';

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: ['', [Validators.required]],
  });

  get f() {
    return this.taskForm.controls;
  }

  onSubmit() {
    if (this.taskForm.invalid) return;
    const formValue = this.taskForm.value;

    const newTask: Task = {
      id: 0, // JSON server will auto-generate
      title: formValue.title ?? '',
      description: formValue.description ?? '',
      completed: false,
      createdAt: new Date(),
    };

    this.store.dispatch(TaskActions.addTask({ task: newTask }));
    this.notificationService.notify('Task created successfully ✅');
    this.router.navigate(['/tasks']);
  }
}
