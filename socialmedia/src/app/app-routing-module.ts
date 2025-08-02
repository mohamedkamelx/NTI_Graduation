import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Posts } from './components/posts/posts';
import { Postdetails } from './components/postdetails/postdetails';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { CreatePost } from './components/create-post/create-post';

const routes: Routes = [
    {path:'',component:Posts},
    {path:'feed',component:Posts},
    {path:'postdetails/:id',component:Postdetails},
    {path:"login",component:Login},
    {path:"register",component:Register},
    {path:"create-post",component:CreatePost}

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
