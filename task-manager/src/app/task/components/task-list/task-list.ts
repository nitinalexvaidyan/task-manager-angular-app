import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {Task} from './../../models/task.model'
import { TaskItem } from '../task-item/task-item'; 
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [FormsModule, TaskItem, CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.scss',
})
export class TaskList implements OnInit {
    tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Angular',
      description: 'Complete Day 1 & 2 labs',
      completed: false,
      createdAt: new Date()
    },
    {
      id: 2,
      title: 'Build API',
      description: 'Setup FastAPI backend',
      completed: true,
      createdAt: new Date()
    },
    {
      id: 3,
      title: 'Build API 3',
      description: 'Setup FastAPI backend 3',
      completed: true,
      createdAt: new Date()
    }
  ];

  constructor() { }
  ngOnInit(): void {
    console.log('TaskListComponent initialized');
  }

  onDeleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }
}
