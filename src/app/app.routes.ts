import { Routes } from '@angular/router';
import { RouterModule } from '@angular/router';
import { NgModule } from '@angular/core';
import { LoginComponent } from './Module/login/login.component';
import { HomeComponent } from './Module/home/home.component';
import { InvoiceComponent } from './Module/invoice/invoice.component';
import { DispatchComponent } from './Module/dispatch/dispatch.component';
import { PackagingComponent } from './Module/packaging/packaging.component';
import { ProductivityComponent } from './Module/productivity/productivity.component';
import { AccessdeniedComponent } from './Layouts/accessdenied/accessdenied.component';
import { AuthGuard } from './Authguard/auth.guard';
export const routes: Routes = [
    //{path: '',redirectTo: 'login',pathMatch:'full'},
    {path:'' , component:LoginComponent}, 
    {canActivate: [AuthGuard],path: 'home', component:HomeComponent}, 
    {canActivate: [AuthGuard],path: 'invoice', component:InvoiceComponent},
    {canActivate: [AuthGuard],path: 'dispatch', component:DispatchComponent},
    {canActivate: [AuthGuard],path: 'packaging', component:PackagingComponent},
    {canActivate: [AuthGuard],path: 'productivity', component:ProductivityComponent},
    {canActivate: [AuthGuard],path : 'accessdenied', component:AccessdeniedComponent},
    
];
