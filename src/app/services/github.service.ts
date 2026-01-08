import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GithubService {
  private BASE_URL = '/api/users';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `token ${environment.githubToken}`
    });
  }

  getUser(username: string): Observable<any> {
    return this.http.get(`${this.BASE_URL}/${username}`, { headers: this.getHeaders() });
  }

  getRepos(username: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.BASE_URL}/${username}/repos?sort=stars&per_page=6`,
      { headers: this.getHeaders() }
    );
  }

  getOrgs(username: string) {
    return this.http.get<any[]>(
      `${this.BASE_URL}/${username}/orgs`,
      { headers: this.getHeaders() }
    );
  }

  getAllRepos(username: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.BASE_URL}/${username}/repos?per_page=100`,
      { headers: this.getHeaders() }
    );
  }

  getEvents(username: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.BASE_URL}/${username}/events/public?per_page=100`,
      { headers: this.getHeaders() }
    );
  }
}