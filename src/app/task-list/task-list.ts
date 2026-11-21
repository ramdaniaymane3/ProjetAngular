import { Component, signal, computed } from '@angular/core';
interface Task {
  id: number;
  title: string;
}
@Component({
  imports: [],
  selector: 'app-task-list',
  styleUrl: './task-list.scss',
  templateUrl: './task-list.html',
})
export class TaskList {
  tasks = signal<Task[]>([]);
  count = computed(()=> this.tasks().length);
  addTask(): void {
    const task: Task = {
      id: Date.now(),
      title: 'Nouvelle tache'
    };
    this.tasks.update(items => [...items, task]);
  }
  clear(): void {
    this.tasks.set([]);
  }
}
