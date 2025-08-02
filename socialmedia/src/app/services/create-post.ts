import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Userservice } from './login'; // Assuming this exposes getToken()
import { Post } from '../../models/models';

@Injectable({
  providedIn: 'root'
})
export class CreatePostServ {
  private baseUrl = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  async create(txt: string,img:string): Promise<any> {
    console.log(img)
    try {
      const token = Userservice.getToken(); 
      const headers = new HttpHeaders({
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      });

      const body = { text: txt , post_image:img};

      const response = await firstValueFrom(
        this.http.post<Post>(`${this.baseUrl}/posts`, body, { headers })
      );

      return response;

    } catch (error: any) {
      throw new Error(error?.error?.message || 'Post creation failed');
    }
  }
}
