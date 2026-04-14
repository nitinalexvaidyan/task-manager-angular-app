import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './../../models/task.model';
import { TaskItem } from '../task-item/task-item';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { NotificationService } from '../../../core/services/notification';

import { Store } from '@ngrx/store';
import { selectTasks, selectLoading, selectError } from '../../../store/tasks/task.selectors';
import * as TaskActions from '../../../store/tasks/task.actions';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule, TaskItem, CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  private store = inject(Store);

  newTaskTitle: string = '';
  newTaskStatus: boolean = true;
  newTaskDesc: string = '';

  tasks$ = this.store.select(selectTasks);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  private notificationService = inject(NotificationService);
  private taskService = inject(TaskService);

  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());
  }

  addTask() {
    if (this.newTaskTitle) {
      const newTask: Task = {
        id: 0,
        title: this.newTaskTitle,
        description: this.newTaskDesc || 'New task',
        completed: this.newTaskStatus,
        createdAt: new Date(),
      };

      this.taskService.createTask(newTask).subscribe(() => {
        this.notificationService.notify('Task created successfully ✅');

        this.store.dispatch(TaskActions.loadTasks());

        this.newTaskTitle = '';
        this.newTaskDesc = '';
      });
    }
  }

  onDeleteTask(id: number) {
    this.taskService.deleteTask(id).subscribe(() => {
      this.store.dispatch(TaskActions.loadTasks());
    });
  }
}
