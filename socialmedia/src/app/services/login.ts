import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, firstValueFrom } from 'rxjs';
import { User } from '../../models/models';

interface LoginResponse {
  token: string;
  message?: string;
}

export let me:User ={
  _id: "0",
  username: "annonymous"
};

@Injectable({
  providedIn: 'root'
})
export class Userservice {
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  async login(username: string, password: string): Promise<LoginResponse> {
    const loginData = { username, password };
    
    try {
      const response = await firstValueFrom(
        this.http.post<LoginResponse>(`${this.baseUrl}/users/login`, loginData, {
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

  async getCurrentUser(): Promise<User> {
    const token = Userservice.getToken();
    
    if (!token) {
      throw new Error('No authentication token found');
    }

    try {
      const user = await firstValueFrom(
        this.http.get<User>(`${this.baseUrl}/users`, { // Adjust URL as needed
          headers: new HttpHeaders({
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          })
        })
      );
      
      me = user;
      return user;
    } catch (error: any) {
      throw new Error(error.error?.message || 'Failed to get user data');
    }
  }

  static getToken(): string | null {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
  }

  isLoggedIn(): boolean {
    return !!Userservice.getToken();
  }

  logout(): void {
    localStorage.removeItem('authToken');
    sessionStorage.removeItem('authToken');
  }

  getAuthHeaders(): HttpHeaders {
    const token = Userservice.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
}
