import { Component, OnInit } from '@angular/core';
import { PostService } from '../../services/posts';
import { ReactionService } from '../../services/reaction';

@Component({
  selector: 'app-posts',
  standalone: false,
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts implements OnInit {
  myposts: any[] = [];

  constructor(
    private PostService: PostService,
    private reactionService: ReactionService
  ) {}

  ngOnInit(): void {
    this.myposts = this.PostService.getPosts()
    if (this.myposts.length === 0){
    this.PostService.loadPosts().subscribe({
      next: (data) => {
        this.myposts = data;
        this.PostService.setPosts(data);
      },
      error: (error) => {
        console.error('HTTP Error:', error);
      }
    });}
  }

  toggleLike(post: any): void {
    this.reactionService.likePost(post._id).subscribe();
    if (post.isliked) {
          post.isliked = false;
          post.likecount--;
    } else {
          post.isliked = true;
          post.likecount++;
    }
  }

}