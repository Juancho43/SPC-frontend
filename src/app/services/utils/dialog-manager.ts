import {Dialog, DialogConfig} from '@angular/cdk/dialog';
import {ComponentType} from '@angular/cdk/portal';
import {inject, Injectable, TemplateRef} from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class DialogManager {
 dialog = inject(Dialog);

  openDialog<T = unknown>(component: ComponentType<T> | TemplateRef<T>, config: DialogConfig<any, any, any> = { hasBackdrop: true }): void {
    this.dialog.open(component, config as any);
  }
  closeAllDialogs(): void {
    this.dialog.closeAll();
  }
}
