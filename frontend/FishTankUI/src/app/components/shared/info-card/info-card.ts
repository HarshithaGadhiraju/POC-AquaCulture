import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-info-card',
  template: `
    <div class="info-card">
      <span class="info-label">{{ label }}</span>
      <ng-content />
    </div>
  `,
  styleUrl: './info-card.scss',
})
export class InfoCardComponent {
  @Input() label!: string;
}
