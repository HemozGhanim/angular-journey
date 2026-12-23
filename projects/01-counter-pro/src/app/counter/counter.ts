import { Component, inject } from '@angular/core';
import { HistoryList } from './history-list/history-list';
import { CounterStore } from './counter.store';

@Component({
  selector: 'app-counter',
  imports: [HistoryList],
  providers: [CounterStore],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  protected readonly store = inject(CounterStore);
}
