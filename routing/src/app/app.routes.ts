import { Routes } from '@angular/router';
import { authGuard } from '../auth.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: "full"
    },
    {
        path: 'home',
        loadComponent: () => import('./home/home.component').then(m => m.HomeComponent)
    },
    {
        path: 'user/:id',
        loadComponent: () => import('./user/user.component').then(m => m.UserComponent)
    },
    {
        path: 'dashboard',
        loadComponent: () => import('./dashboard/dashboard/dashboard.component').then(m => m.DashboardComponent),
        canActivate: [authGuard],
        children: [
            {
                path: '',
                loadComponent: () => import('./dashboard/details/details.component').then(m => m.DetailsComponent)
            },
            {
                path: 'stats',
                loadComponent: () => import('./dashboard/stats/stats.component').then(m => m.StatsComponent)
            }
        ]
    },
    {
        path: 'feature',
        loadComponent: () => import('./feature/feature.component').then(m => m.FeatureComponent)
    },
    {
        path: 'admin',
        loadChildren: () => import('./admin.routes').then(m => m.adminRoutes)
    },
    {
        path: 'h',
        loadComponent: () => import('./dyimple/dyimple.component').then(m => m.DyimpleComponent)
    },
    {
        path: '**',
        loadComponent: () => import('./not-found/not-found.component').then(m => m.NotFoundComponent)
    },


];
