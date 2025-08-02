import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Userservice } from './login';
const token = Userservice.getToken()
const headers = { 'Authorization':`Bearer ${token}`};
@Injectable({
  providedIn: 'root'
})
export class ReactionService {

  private readonly API_URL = 'http://127.0.0.1:8000/react';
  constructor(private http: HttpClient) {}

  likePost(id:string): Observable<any> {
    return this.http.post(`${this.API_URL}/${id}`, { headers });
  }

}
