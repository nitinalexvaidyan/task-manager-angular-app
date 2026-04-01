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
  // ___ class variables ___
  newTaskTitle: string = ""
  newTaskStatus: boolean = true
  newTaskDesc: string = ""

  tasks: Task[] = [
    {
      id: 1,
      title: 'Learn Angular Basics',
      description: 'Complete basics learing in the Day 1 & 2 labs',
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
      title: 'Capstone Project',
      description: 'Attempt the capstone project and complete the training',
      completed: true,
      createdAt: new Date()
    }
  ];

  // ___ Initialisation of component ___
  ngOnInit(): void {
    console.log('TaskListComponent initialized');
  }
  
  // ___ Class methods ___
  addTask() {
    if (this.newTaskTitle) {
      const newTask: Task = {
        id: this.tasks.length + 1,
        title: this.newTaskTitle,
        description: this.newTaskDesc || 'New task',
        completed: this.newTaskStatus,
        createdAt: new Date()
      };
      this.tasks.push(newTask);
      // Reset inputs
      this.newTaskTitle = ''; 
      this.newTaskDesc = '';
    }else{
      console.log("No validf title names provided")
    }
  }

  onDeleteTask(id: number) {
    this.tasks = this.tasks.filter(task => task.id !== id);
  }
}
