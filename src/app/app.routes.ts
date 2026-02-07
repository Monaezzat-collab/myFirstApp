import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Error } from './components/error/error';
import { Blog } from './components/blog/blog';
import { BlogDetail } from './components/blog-detail/blog-detail';
import { viewChild } from '@angular/core';

export const routes: Routes = [
    {path:"",redirectTo:"home",pathMatch:'full'},
    { path: 'home', component: Home,title:"الرئيسية" },
    {path:'blog',component:Blog,title:"المدونة"},
     { path: 'blog/:slug', component: BlogDetail,title:"المدونة"},
    {path:"**",component:Error,title:"NotFound page"},

];
