import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-task-list',
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
    ngOnInit(): void {
      console.log('TaskListComponent initialized');
    }

}
