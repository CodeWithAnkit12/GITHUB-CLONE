import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  @Input() user: any = null;
  @Output() tabChange = new EventEmitter<string>();
  
  activeTab: string = 'Overview';

  tabs = [
    { name: 'Overview', icon: '📘' },
    { name: 'Repositories', icon: '📦', count: 31 },
    { name: 'Projects', icon: '📊' },
    { name: 'Packages', icon: '🎁' },
    { name: 'Stars', icon: '⭐', count: 6 },
  ];

  setActive(tab: string) {
    this.activeTab = tab;
    this.tabChange.emit(tab.toLowerCase());
  }
}