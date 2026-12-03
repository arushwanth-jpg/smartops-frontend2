import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface TeamMemberDashboardOverview {
  [key: string]: unknown;
}

@Injectable({ providedIn: 'root' })
export class TeamMemberDashboardService {
  private readonly overviewUrl =
    `${environment.apiUrl.replace(/\/+$/, '')}/teammember_dashboard/overview/`;

  constructor(private readonly http: HttpClient) {}

  getOverview(): Observable<any> {
    return this.http.get<TeamMemberDashboardOverview>(this.overviewUrl);
  }
}
