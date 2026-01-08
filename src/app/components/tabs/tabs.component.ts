import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tabs.component.html',
  styleUrl: './tabs.component.css',
})
export class TabsComponent {
  tabs = ['Repositories', 'Projects', 'Packages'];
  activeTab = 'Repositories';

  selectTab(tab: string) {
    this.activeTab = tab;
  }
}
