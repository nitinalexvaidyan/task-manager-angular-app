import { Task } from '../../task/models/task.model';

export const TASK_FEATURE_KEY = 'tasks';

export interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  selectedTask: Task | null;
}

export const initialState: TaskState = {
  tasks: [],
  loading: false,
  error: null,
  selectedTask: null,
};
