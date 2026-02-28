import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todolist',
  imports: [NgFor, FormsModule],
  templateUrl: './todolist.component.html',
  styleUrl: './todolist.component.css',
})
export class TodolistComponent {
  ntodo = '';
  todos = ['goto goa', 'play cricket', 'create football'];
  addTodo() {
    this.todos.push(this.ntodo);
  }
}
