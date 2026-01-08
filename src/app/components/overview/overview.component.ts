import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GithubService } from '../../services/github.service';

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './overview.component.html',
})
export class OverviewComponent implements OnInit {
  repos: any[] = [];
  loading = true;

  constructor(private githubService: GithubService) {}

  ngOnInit(): void {
    this.githubService.getRepos('shreeramk').subscribe({
      next: (repos) => {
        this.repos = repos
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}
