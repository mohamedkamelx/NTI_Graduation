import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap } from 'rxjs';
import {CommentObj, Post, User} from '../../models/models'
import { me, Userservice } from './login';

const token = Userservice.getToken()

const headers = { 'Authorization': `Bearer ${token}`};
interface CommentResponse {

  comnt: CommentObj;
}


@Injectable({
  providedIn: 'root',
})
export class PostService {
  private readonly API_URL = 'http://127.0.0.1:8000';
  private posts: Post[] = [];
  constructor(private http: HttpClient) {}

  loadPosts(): Observable<any> {
    return this.http.get(`${this.API_URL}/posts`, { headers });
  }
  setPosts(data: Post[]) {
    this.posts = data;
  }
  async newpost(data: Post) {
    const thepost:Post = {
        _id: data._id,
        text: data.text,
        userId: me,
        sharetime: data.sharetime, 
        post_image:data.post_image,
        __v: 0,
        isliked: false,
        comments: [],
        likecount: 0,
        commentscount: 0
    }
    console.log(thepost);
    this.posts.push(thepost)
  }
  getPosts(): Post[] {
    return this.posts;
  }
getPostByID(idy: string): Post | undefined {
    return this.posts.find(p => p._id === idy);
  }
  comment(txt:string,postid:string): Observable<CommentResponse> {
    return this.http.post<CommentResponse>(`${this.API_URL}/react/comment/${postid}`, {text:txt},{ headers });
  }
}
