import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  of,
  Observable,
  tap,
  map,
  combineLatest,
  startWith,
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
export class SearchComponent implements OnInit {
  private taskService = inject(TaskService);

  // 🔥 Inputs
  searchControl = new FormControl('');
  filterControl = new FormControl<'all' | 'completed' | 'pending'>('all');

  // 🔥 Output stream
  tasks$!: Observable<Task[]>;

  loading = false;
  error: string | null = null;

  ngOnInit(): void {
    this.tasks$ = combineLatest([
      this.searchControl.valueChanges.pipe(startWith('')),
      this.filterControl.valueChanges.pipe(startWith('all')),
    ]).pipe(
      debounceTime(300),

      distinctUntilChanged(),

      switchMap(([term, filter]) => {
        this.loading = true;
        this.error = null;

        if (!term || term.length < 2) {
          this.loading = false;
          return of([]);
        }

        return this.taskService.searchTasks(term);
      }),

      // 🔥 Apply filter
      map((tasks) => {
        const filter = this.filterControl.value;

        if (filter === 'completed') {
          return tasks.filter((t) => t.completed);
        }

        if (filter === 'pending') {
          return tasks.filter((t) => !t.completed);
        }

        return tasks;
      }),

      // 🔥 Side effect
      tap((tasks) => {
        console.log('Tasks received:', tasks.length);
        this.loading = false;
      }),

      catchError((err) => {
        console.error(err);
        this.error = 'Search failed';
        this.loading = false;
        return of([]);
      }),
    );
  }
}
