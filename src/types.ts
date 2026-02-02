export interface Task {
  id: string;
  title: string;
  completed: boolean;
  dueDate: string | null;
  dueTime: string | null;
  listId: string;
  createdAt: Date;
}

export interface TaskList {
  id: string;
  name: string;
  color: string;
}
