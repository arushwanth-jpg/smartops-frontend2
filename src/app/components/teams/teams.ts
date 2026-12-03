
import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { finalize } from 'rxjs';

import { TeamMemberDashboardService } from '../../services/team-member-dashboard.service';

interface Team {
  id: number;
  team_name: string;
  description?: string;
}

@Component({
  selector: 'app-team-member-teams-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './teams.html',
  styleUrl: './teams.css'
})
export class TeamMemberTeamsPage implements OnInit {

  teams: Team[] = [];

  loading = false;
  error = '';

  constructor(
    private readonly dashboardService: TeamMemberDashboardService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading = true;
    this.error = '';

    this.cdr.detectChanges();

    this.dashboardService.getOverview()
      .pipe(
        finalize(() => {
          this.loading = false;

          // Force Angular to update the HTML
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (response: any) => {

          const data =
            response?.Data ??
            response?.data ??
            response;

          const teamList =
            data?.team_list ??
            data?.teams ??
            data?.teamList ??
            [];

          const list = Array.isArray(teamList)
            ? teamList
            : Array.isArray(teamList?.results)
              ? teamList.results
              : [];

          this.teams = list.map(
            (team: any, index: number) => ({
              id: team.id ?? index,
              team_name:
                team.team_name ??
                team.name ??
                team.team ??
                'Unnamed Team',
              description:
                team.description ?? ''
            })
          );

          this.loading = false;

          this.cdr.detectChanges();

          console.log('Teams loaded:', this.teams);
        },

        error: (error: any) => {

          console.error('Teams overview error:', error);

          this.teams = [];

          this.error =
            error?.error?.detail ||
            'Unable to load your teams.';

          this.loading = false;

          this.cdr.detectChanges();
        }
      });
  }

  trackByTeamId(index: number, team: Team): number {
    return team.id;
  }
}
