import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
  <div class="modal-backdrop" (click)="onBackdrop()"></div>
  <div class="modal">
    <header class="modal-header">
      <h3>{{ title }}</h3>
      <button class="close" (click)="close.emit()">✕</button>
    </header>
    <section class="modal-body">
      <ng-content></ng-content>
    </section>
  </div>
  `,
  styles: [
    `:host{position:fixed;inset:0;display:block;z-index:1000}`,
    `.modal-backdrop{position:fixed;inset:0;background:rgba(0,0,0,0.5)}`,
    `.modal{position:relative;max-width:640px;margin:6vh auto;background:white;border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,0.3);overflow:hidden}`,
    `.modal-header{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #eee}`,
    `.modal-body{padding:16px}`,
    `.close{background:transparent;border:0;font-size:18px;cursor:pointer}`
  ]
})
export class ModalComponent {
  @Input() title = '';
  @Output() close = new EventEmitter<void>();

  onBackdrop() {
    this.close.emit();
  }
}
