import { Routes } from '@angular/router';
import { authGuard } from './auth/auth.guard';
import { roleGuard } from './auth/role.guard';

export const routes: Routes = [
  { path: 'login', loadComponent: () => import('./components/login/login').then(m => m.Login) },
  { path: '', redirectTo: 'team-member/dashboard', pathMatch: 'full' },
  {
    path: 'team-member',
    canActivate: [authGuard, roleGuard],
    data: { roles: ['Team Member', 'TEAM_MEMBER', 'TeamMember'] },
    loadComponent: () => import('./components/team-member-layout/team-member-layout').then(m => m.TeamMemberLayout),
    children: [
      { path: 'dashboard', loadComponent: () => import('./components/dashboard/dashboard').then(m => m.Dashboard) },
      { path: 'tickets', loadComponent: () => import('./components/ticket/ticket').then(m => m.Tickets) },
      { path: 'teams', loadComponent: () => import('./components/teams/teams').then(m => m.TeamMemberTeamsPage) },
      { path: 'knowledge-base', loadComponent: () => import('./components/knowledge-base/knowledge-base').then(m => m.KnowledgeBase) },
      { path: 'knowledge-base/:id', loadComponent: () => import('./components/knowledge-base-details/knowledge-base-details').then(m => m.KnowledgeBaseDetails) },
      { path: 'knowledge-base/:id/edit', loadComponent: () => import('./components/knowledge-base-edit/knowledge-base-edit').then(m => m.KnowledgeBaseEdit) },
      { path: 'ai-results', loadComponent: () => import('./components/ai-results/ai-results').then(m => m.AiResults) },
      { path: 'audit-log', loadComponent: () => import('./components/audit-log/audit-log').then(m => m.AuditLog) },
      { path: 'sla-configuration', loadComponent: () => import('./components/sla-config/sla-config').then(m => m.SlaConfig) },
      { path: 'notifications', loadComponent: () => import('./components/notifications/notifications').then(m => m.Notifications) },
      { path: 'settings', loadComponent: () => import('./components/settings/settings').then(m => m.Settings) },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  },
  { path: '**', redirectTo: 'team-member/dashboard' }
];
