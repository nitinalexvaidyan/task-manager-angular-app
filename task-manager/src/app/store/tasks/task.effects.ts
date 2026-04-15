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
          // 🔥 FORMAT DATA HERE
          map((tasks) => {
            console.log('API tasks:', tasks); // ✅ HERE
            const formattedTasks = tasks.map((task) => ({
              ...task,
              id: Number(task.id),
              createdAt: new Date(task.createdAt),
            }));
            console.log('Formatted tasks:', formattedTasks); // ✅ HERE
            return TaskActions.loadTasksSuccess({ tasks: formattedTasks });
          }),

          catchError((error) =>
            of(TaskActions.loadTasksFailure({ error: 'Failed to load tasks' })),
          ), // ❌ error
        ),
      ),
    ),
  );

  addTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.addTask),
      switchMap(({ task }) =>
        this.taskService.createTask(task).pipe(
          map((createdTask) => TaskActions.addTaskSuccess({ task: createdTask })),
          catchError(() => of(TaskActions.addTaskFailure({ error: 'Failed to add task' }))),
        ),
      ),
    ),
  );

  deleteTask$ = createEffect(() =>
    this.actions$.pipe(
      ofType(TaskActions.deleteTask),
      switchMap(({ id }) =>
        this.taskService.deleteTask(id).pipe(
          map(() => TaskActions.deleteTaskSuccess({ id })),
          catchError(() => of(TaskActions.deleteTaskFailure({ error: 'Failed to delete task' }))),
        ),
      ),
    ),
  );
}
