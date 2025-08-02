import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Posts } from './components/posts/posts';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { Postdetails } from './components/postdetails/postdetails';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { CreatePost } from './components/create-post/create-post';

@NgModule({
  declarations: [
    App,
    Posts,
    Postdetails,
    Login,
    Register,
    CreatePost
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
