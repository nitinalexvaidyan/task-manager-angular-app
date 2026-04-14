import { Injectable, inject } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TaskService } from '../../task/services/task';
import * as TaskActions from './task.actions';
import { switchMap, map, catchError, of } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable()
export class TaskEffects {
  private actions$ = inject(Actions);
  private taskService = inject(TaskService);

  loadTasks$ = createEffect(() =>
    this.actions$.pipe(
      delay(1500), // 🔥 ADD THIS (1.5 sec delay)
      // 🔥 listen for action
      ofType(TaskActions.loadTasks),

      // 🔥 call API
      switchMap(() =>
        this.taskService.getTasks().pipe(
          // ✅ success
          map((tasks) => TaskActions.loadTasksSuccess({ tasks })),

          // ❌ error
          catchError((error) =>
            of(
              TaskActions.loadTasksFailure({
                error: 'Failed to load tasks',
              }),
            ),
          ),
        ),
      ),
    ),
  );
}
