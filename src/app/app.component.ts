import { Component } from '@angular/core';
import { CounterComponent } from './counter/counter.component';
import { TodolistComponent } from './todolist/todolist.component';

//meta data
@Component({
  selector: 'app-root',
  imports: [CounterComponent, TodolistComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {}
