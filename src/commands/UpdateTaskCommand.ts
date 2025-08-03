import { AbstractCommand } from './AbstractCommand';
import { TaskList } from '../models/TaskList';
import { Task } from '../models/Task';

export class UpdateTaskCommand extends AbstractCommand {
  private oldTaskState?: Task;

  constructor(
      private taskList: TaskList,
      private taskId: string,
      private updates: Partial<Task>
  ) {
    super();
  }

  execute(): void {
    const task = this.taskList.getAllTasks().find(t => t.id === this.taskId);
    if (task) {
      this.oldTaskState = { ...task };
      this.taskList.updateTask(this.taskId, this.updates);
    }
  }

  undo(): void {
    if (this.oldTaskState) {
      this.taskList.updateTask(this.taskId, this.oldTaskState);
    }
  }
}
