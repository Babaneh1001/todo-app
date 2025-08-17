import { Component, inject } from '@angular/core';

import { TodosService } from '../../services/todos.service';
import { filtersForTodo } from '../../types/filter.enum';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todos-footer',
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {

  todoService = inject(TodosService);
  filter = this.todoService.filterSignal();
  filterEnum = filtersForTodo;

}
