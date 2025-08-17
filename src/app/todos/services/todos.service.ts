import { Injectable, signal } from "@angular/core";
import { TodosInterface } from "../types/todos.interface";
import { filtersForTodo } from "../types/filter.enum";

@Injectable({
  providedIn: 'root'
})

export class TodosService {

  todosSignal = signal<TodosInterface[]>([]);

  filterSignal = signal<filtersForTodo>(filtersForTodo.all);

  addTodo(text: string): void {
    // create a new todo with the TodosInterface
    const newTodo: TodosInterface = {
      text, 
      isCompleted: false,
      id: Math.random().toString(16)
    }

    // update the todosSignal with new value
    this.todosSignal.update((todos) => [...todos, newTodo])
  }

}