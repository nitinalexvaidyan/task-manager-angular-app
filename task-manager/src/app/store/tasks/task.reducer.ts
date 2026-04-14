import { createReducer, on } from '@ngrx/store';
import { initialState } from './task.state';
import * as TaskActions from './task.actions';

export const taskReducer = createReducer(
  initialState,

  // _________________ Load Tasks _________________
  on(TaskActions.loadTasks, (state) => ({
    ...state,
    loading: true,
    error: null,
  })),
  on(TaskActions.loadTasksSuccess, (state, { tasks }) => ({
    ...state,
    loading: false,
    tasks: tasks,
  })),
  on(TaskActions.loadTasksFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error: error,
  })),

  // _________________ Add / Create Task _________________
  on(TaskActions.addTask, (state) => ({
    ...state,
    loading: true,
  })),
  on(TaskActions.addTaskSuccess, (state, { task }) => ({
    ...state,
    loading: false,
    tasks: [...state.tasks, task], // 🔥 append new task
  })),
  on(TaskActions.addTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),

  // _________________ Delete Task _________________
  on(TaskActions.deleteTask, (state) => ({
    ...state,
    loading: true,
  })),
  on(TaskActions.deleteTaskSuccess, (state, { id }) => ({
    ...state,
    loading: false,
    tasks: state.tasks.filter((task) => task.id !== id),
  })),
  on(TaskActions.deleteTaskFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
);
