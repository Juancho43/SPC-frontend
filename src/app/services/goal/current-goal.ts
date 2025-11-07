import {Injectable, signal} from '@angular/core';
import {Goal} from './Goal';

@Injectable({
  providedIn: 'root'
})
export class CurrentGoal {
 private goal = signal<Goal | null>(null);
 resetGoal(){
  this.goal.set(null);
 }
  setGoal(goal: Goal){
    this.goal.set(goal);
  }
  getGoal(){
   return this.goal;
  }

}
