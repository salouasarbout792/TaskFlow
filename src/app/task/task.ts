import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task.html',
  styleUrl: './task.css'
})
export class Task {
  tasks = [
    { id: 1, title: 'Lire le cours' }
  ];
}