import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { User } from '../../models/models';


interface RegisterResponse {
  token: string;
  message?: string;
}


@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  async register(username: string, password: string): Promise<RegisterResponse> {
    const regData = { username, password };
    
    try {
      const response = await firstValueFrom(
        this.http.post<RegisterResponse>(`${this.baseUrl}/users/register`, regData, {
          headers: new HttpHeaders({
            'Content-Type': 'application/json'
          })
        })
      );
      
      return response;
    } catch (error: any) {
      throw new Error(error.error?.message || 'Login failed');
    }
  }
}
