import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ChecklistItem {
  text: string;
  done: boolean;
}

interface Task {
  title: string;
  done: boolean;
  checklist: ChecklistItem[];
}

interface Category {
  id: number;
  name: string;
  tasks: Task[];
}

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.css'],
})
export class TasksComponent {
  categories: Category[] = [
    {
      id: 1,
      name: 'Casa',
      tasks: [
        {
          title: 'Limpar casa',
          done: false,
          checklist: [
            { text: 'Varrer', done: false },
            { text: 'Passar pano', done: false },
          ],
        },
      ],
    },
  ];

  selectedCategory: Category | null = null;
  newCategoryName = '';
  newTaskTitle = '';

  selectCategory(category: Category) {
    this.selectedCategory = category;
  }

  addCategory() {
    if (!this.newCategoryName.trim()) return;

    this.categories.push({
      id: Date.now(),
      name: this.newCategoryName,
      tasks: [],
    });

    this.newCategoryName = '';
  }

  addTask() {
    if (!this.newTaskTitle.trim() || !this.selectedCategory) return;

    this.selectedCategory.tasks.push({
      title: this.newTaskTitle,
      done: false,
      checklist: [],
    });

    this.newTaskTitle = '';
  }

  deleteTask(task: Task) {
    if (!this.selectedCategory) return;

    this.selectedCategory.tasks = this.selectedCategory.tasks.filter(
      (t) => t !== task,
    );
  }

  addChecklistItem(task: Task, input: HTMLInputElement) {
    if (!input.value.trim()) return;

    task.checklist.push({
      text: input.value,
      done: false,
    });

    input.value = '';
  }

  toggleTask(task: Task) {
    task.checklist.forEach((item) => (item.done = task.done));
  }

  updateTaskStatus(task: Task) {
    task.done =
      task.checklist.length > 0 && task.checklist.every((item) => item.done);
  }

  getProgress(): number {
    if (!this.selectedCategory) return 0;

    const checklistItems = this.selectedCategory.tasks.flatMap(
      (task) => task.checklist,
    );

    if (checklistItems.length === 0) return 0;

    const doneItems = checklistItems.filter((item) => item.done).length;

    return Math.round((doneItems / checklistItems.length) * 100);
  }

  deleteCategory(category: Category) {
    this.categories = this.categories.filter((c) => c !== category);
    if (this.selectedCategory === category) {
      this.selectedCategory = null;
    }
  }
}
