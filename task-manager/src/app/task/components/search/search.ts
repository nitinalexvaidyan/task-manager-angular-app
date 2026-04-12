import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import {
  Subject,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  of,
  retry,
  takeUntil,
  filter,
} from 'rxjs';
import { TaskService } from '../../services/task';
import { Task } from '../../models/task.model';
import { TaskItem } from '../../components/task-item/task-item';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TaskItem],
  templateUrl: './search.html',
})
export class SearchComponent implements OnInit, OnDestroy {
  private taskService = inject(TaskService);
  searchControl = new FormControl('');
  tasks: Task[] = [];
  loading = false;
  error: string | null = null;

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(
        filter((val): val is string => val !== null),
        debounceTime(300), // wait typing
        distinctUntilChanged(), // avoid duplicates
        switchMap((term: string) => {
          this.loading = true;
          this.error = null;

          if (!term || term.length < 2) {
            this.loading = false;
            return of([]);
          }
          return this.taskService.searchTasks(term);
        }),
        retry(2),
        catchError((err) => {
          console.error(err);
          this.error = 'Search failed';
          this.loading = false;
          return of([]);
        }),
        takeUntil(this.destroy$),
      )
      .subscribe((results) => {
        this.tasks = results;
        this.loading = false;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
