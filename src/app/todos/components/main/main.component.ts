import { Component, computed, inject } from '@angular/core';
import { TodosService } from '../../services/todos.service';
import { filtersForTodo } from '../../types/filter.enum';

@Component({
  selector: 'app-todos-main',
  imports: [],
  templateUrl: './main.component.html',
  styleUrl: './main.component.scss'
})
export class MainComponent {

  todosService = inject(TodosService);

  // computed signal 
  visibleTodos = computed(() => {
    const todos = this.todosService.todosSignal();
    const filter = this.todosService.filterSignal();

    if (filter === filtersForTodo.active) {
      return todos.filter((todo) => !todo.isCompleted)
    } else if (filter === filtersForTodo.completed) {
      return todos.filter((todo) => todo.isCompleted)
    }
    return todos;
  });
}
