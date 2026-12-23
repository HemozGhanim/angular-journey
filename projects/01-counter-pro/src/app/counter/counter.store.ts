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
  readonly startingValue = 0;
  private nextId = 0;

  //state
  private readonly _value = signal<number>(this.startingValue);
  private readonly _step = signal<number>(this.steps[0]);
  private readonly _history = signal<HistoryEntry[]>([]);

  //public read-only view of the state (components can read, but not .set())
  readonly value = this._value.asReadonly();
  readonly step = this._step.asReadonly();
  readonly history = this._history.asReadonly();

  //computed
  canIncrement = computed(() => {
    return this._value() < this.max;
  });

  canDecrement = computed(() => {
    return this._value() > this.min;
  });

  canUndo = computed(() => {
    return this._history().length > 0;
  });

  canReset = computed(() => {
    return this._value() !== this.startingValue;
  });

  progress = computed(() => {
    return (this._value() - this.min) / (this.max - this.min);
  });

  //methods
  increment() {
    this.moveTo('increment', this._value() + this._step());
  }

  decrement() {
    this.moveTo('decrement', this._value() - this._step());
  }

  reset() {
    this.moveTo('reset', this.startingValue);
  }

  setStep(newStep: number) {
    if (this.steps.includes(newStep)) {
      this._step.set(newStep);
    }
  }

  undo() {
    const lastChange = this._history()[0];
    if (!lastChange) {
      return;
    }
    this._value.set(lastChange.from);
    this._history.update((history) => history.slice(1));
  }

  private moveTo(action: CounterAction, target: number) {
    const fromValue = this._value();
    const notBelowMin = Math.max(target, this.min);
    const safeValue = Math.min(notBelowMin, this.max);
    if (safeValue === fromValue) {
      return;
    }
    this._value.set(safeValue);
    const entry: HistoryEntry = {
      id: this.nextId++,
      action: action,
      from: fromValue,
      to: safeValue,
    };
    this._history.update((history) => [entry, ...history]);
  }
}
