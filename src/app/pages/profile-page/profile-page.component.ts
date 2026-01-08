import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { ContributionGraphComponent } from '../../components/contribution-graph/contribution-graph.component';
import { RepoCardComponent } from '../../components/repo-card/repo-card.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { GithubService } from '../../services/github.service';
import { HeaderComponent } from '../../components/header/header.component';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [
    CommonModule,
    HeaderComponent,
    SidebarComponent,
    ContributionGraphComponent,
    RepoCardComponent,
    FooterComponent
  ],
  templateUrl: './profile-page.component.html',
  styleUrls: ['./profile-page.component.css']
})
export class ProfilePageComponent implements OnInit {
  user: any = null;
  popularRepos: any[] = [];
  loadingUser = true;
  loadingRepos = true;
  activeTab = 'overview';

  constructor(
    private githubService: GithubService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.githubService.getUser('shreeramk').subscribe({
      next: (data) => {
        console.log('✅ User data received:', data);
        this.user = data;
        this.loadingUser = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ Error fetching user:', err);
        this.loadingUser = false;
        this.cdr.detectChanges();
      }
    });

    this.githubService.getRepos('shreeramk').subscribe({
      next: (repos) => {
        console.log('✅ Repos data received:', repos);
        this.popularRepos = repos
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
        this.loadingRepos = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('❌ Error fetching repos:', err);
        this.loadingRepos = false;
        this.cdr.detectChanges();
      }
    });
  }

  onTabChange(tabId: string) {
    this.activeTab = tabId;
    console.log('Tab changed to:', tabId);
  }
}