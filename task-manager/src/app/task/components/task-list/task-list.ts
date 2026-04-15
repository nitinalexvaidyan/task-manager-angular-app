import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from './../../models/task.model';
import { TaskItem } from '../task-item/task-item';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { NotificationService } from '../../../core/services/notification';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { Store } from '@ngrx/store';
import { selectTasks, selectLoading, selectError } from '../../../store/tasks/task.selectors';
import * as TaskActions from '../../../store/tasks/task.actions';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { ViewChild } from '@angular/core';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { TaskFormComponent } from '../task-form/task-form';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [
    FormsModule,
    CommonModule,
    MatTableModule,
    MatButtonModule,
    MatSortModule,
    MatPaginatorModule,
    MatDialogModule,
    MatSnackBarModule,
    MatIconModule,
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
  private store = inject(Store);
  private taskService = inject(TaskService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  ngOnInit(): void {
    this.store.dispatch(TaskActions.loadTasks());
    this.store.select(selectTasks).subscribe((tasks) => {
      this.dataSource.data = tasks;

      // Attach after data loads
      if (this.sort) this.dataSource.sort = this.sort;
      if (this.paginator) this.dataSource.paginator = this.paginator;
    });
  }

  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  displayedColumns: string[] = ['title', 'description', 'completed', 'actions'];
  // tasks$ = this.store.select(selectTasks);

  loading$ = this.store.select(selectLoading);
  error$ = this.store.select(selectError);

  onDeleteTask(id: any) {
    this.store.dispatch(TaskActions.deleteTask({ id }));
    this.snackBar.open('Task deleted 🗑️', 'Close', { duration: 3000 });
  }

  openDialog() {
    this.dialog.open(TaskFormComponent, {
      width: '750px', // 🔥 increase
      maxWidth: '90vw', // 🔥 responsive
      panelClass: 'custom-dialog',
    });
  }
}
