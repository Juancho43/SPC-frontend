import {Injectable, signal} from '@angular/core';
import {Goaleable} from './Goaleable';

@Injectable({
  providedIn: 'root'
})
export class CurrentGoal {
 private goal = signal<Goaleable | null>(null);
 resetGoal(){
  this.goal.set(null);
 }
  setGoal(goal: Goaleable){
    this.goal.set(goal);
  }
  getGoal(){
   return this.goal;
  }
  totalPoints(goal: Goaleable): number {
    const root = goal;
    const sum = (node?: Goaleable): number => {
      if (!node) return 0;
      const self = node.goal?.earnedPoints ?? 0;
      const rawChildren = node.goal?.goals ?? [];
      const children: Goaleable[] = Array.isArray(rawChildren)
        ? (rawChildren as Goaleable[])
        : (rawChildren && typeof rawChildren === 'object')
          ? Object.values(rawChildren) as Goaleable[]
          : [];
      let total = self;
      for (const child of children) {
        total += sum(child as Goaleable);
      }
      return total;
    };
    return sum(root);
  }
  lostPoints(goal: Goaleable): number {
    const root = goal;
    const sum = (node?: Goaleable): number => {
      if (!node) return 0;
      const self = node.goal?.penaltyApplied ?? 0;
      const children = node.goal?.goals ?? [];
      let total = self;
      for (const child of children) {
        total += sum(child as Goaleable);
      }
      return total;
    };
    return sum(root)
  }
}
