import { Component, input } from '@angular/core';
import { CounterAction, HistoryEntry } from '../counter.store';

@Component({
  selector: 'app-history-list',
  templateUrl: './history-list.html',
  styleUrl: './history-list.scss',
})
export class HistoryList {
  readonly entries = input.required<HistoryEntry[]>();

  protected readonly labels: Record<CounterAction, string> = {
    increment: 'Increment',
    decrement: 'Decrement',
    reset: 'Reset',
  };
}
