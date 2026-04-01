import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Task} from './../../models/task.model'

@Component({
  selector: 'app-task-item',
  standalone: true,
  imports: [FormsModule], 
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem implements OnInit {
      @Input() task!: Task;
      @Output() deleteTask = new EventEmitter(); // Emit event

      onDelete(): void {
        this.deleteTask.emit(this.task?.id);
      }
      ngOnInit(): void {
      console.log('TaskItemComponent initialized');
    }
}
