import { computed, Injectable, signal } from '@angular/core';

export type CounterAction = 'increment' | 'decrement' | 'reset';

export interface HistoryEntry {
  id: number;
  action: CounterAction;
  from: number;
  to: number;
}
@Injectable()
export class CounterStore {
  //plain values
  readonly min = -50;
  readonly max = 50;
  readonly steps = [1, 5, 10, 20];
  readonly startingValue = signal<number>(0);
  private nextId = 0;

  //state
  value = signal<number>(0);
  step = signal<number>(this.steps[0]);
  history = signal<HistoryEntry[]>([]);

  //computed
  canIncrement = computed(() => {
    return this.value() < this.max;
  });

  canDecrement = computed(() => {
    return this.value() > this.min;
  });

  canUndo = computed(() => {
    return this.history().length > 0;
  });

  canReset = computed(() => {
    return this.value() !== this.startingValue();
  });

  progress = computed(() => {
    return (this.value() - this.min) / (this.max - this.min);
  });

  //methods
  increment() {
    this.moveTo('increment', this.value() + this.step());
  }
  decrement() {
    this.moveTo('decrement', this.value() - this.step());
  }
  reset() {
    this.moveTo('reset', this.startingValue());
  }

  private moveTo(action: CounterAction, target: number) {
    const fromValue = this.value();
    const notBelowMin = Math.max(target, this.min);
    const safeValue = Math.min(notBelowMin, this.max);
    if (safeValue === fromValue) {
      return;
    }
    this.value.set(safeValue);
    const entry: HistoryEntry = {
      id: this.nextId++,
      action: action,
      from: fromValue,
      to: safeValue,
    };
    this.history.update((history) => [entry, ...history]);
  }

  setStep(newStep: number) {
    if (this.steps.includes(newStep)) {
      this.step.set(newStep);
    }
  }

  undo() {
    const lastChange = this.history()[0];
    if (!lastChange) {
      return;
    }
    this.value.set(lastChange.from);
    this.history.update((history) => history.slice(1));
  }
}
