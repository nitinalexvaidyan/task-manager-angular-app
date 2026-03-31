import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-task-item',
  imports: [],
  templateUrl: './task-item.html',
  styleUrl: './task-item.scss',
})
export class TaskItem implements OnInit {
      ngOnInit(): void {
      console.log('TaskItemComponent initialized');
    }
}
