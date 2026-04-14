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
  private taskService = inject(TaskService);

  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());
  }

  tasks$ = this.store.select(selectTasks);
  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  onDeleteTask(id: any) {
    this.store.dispatch(TaskActions.deleteTask({ id }));
  }
}
