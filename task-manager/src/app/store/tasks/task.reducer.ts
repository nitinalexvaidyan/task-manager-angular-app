import { createReducer, on } from '@ngrx/store';
import { initialState } from './task.state';
import * as TaskActions from './task.actions';

export const taskReducer = createReducer(
  initialState,

  // 🔥 Load Tasks
  on(TaskActions.loadTasks, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),

  // ✅ Success
  on(TaskActions.loadTasksSuccess, (state, { tasks }) => ({
    ...state,
    loading: false,
    tasks: tasks,
  })),

  // ❌ Failure
  on(TaskActions.loadTasksFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error,
  })),
);
