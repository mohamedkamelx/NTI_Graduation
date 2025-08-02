import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PostService } from '../../services/posts';
import { Post } from '../../../models/models';
import { me } from '../../services/login';
import { ReactionService } from '../../services/reaction';

@Component({
  selector: 'app-postdetails',
  standalone: false,
  templateUrl: './postdetails.html',
  styleUrl: './postdetails.css'
})
export class Postdetails implements OnInit {
  me = me;
  postId!: string;
  myposts: Post[] = [];

  constructor(
    private route: ActivatedRoute,
    private _postService: PostService,
    private reactionService: ReactionService
  ) {}

  ngOnInit(): void {
    this.postId = this.route.snapshot.paramMap.get('id')!;
    const post = this._postService.getPostByID(this.postId);
    if (post) {
      this.myposts.push(post);
    } else {
      this._postService.loadPosts().subscribe({
        next: (data) => {
          this._postService.setPosts(data);
          const foundPost = this._postService.getPostByID(this.postId);
          if (foundPost) {
            this.myposts.push(foundPost);
          }
        },
        error: (error) => {
          console.error('Error fetching posts:', error);
        }
      });
    }
  }
  createcomment(x:string,postid:string){
      this._postService.comment(x,postid).subscribe({
            next: (res) => {
              console.log(res)
              this.myposts[0].comments.push(res.comnt)
            },
            error: (error) => {
              console.error('Error commmenting post:', error);
            }        
      })
  }
  toggleLike(post: any): void {
    this.reactionService.likePost(post._id).subscribe({
      next: () => {
        if (post.isliked) {
          post.isliked = false;
          post.likecount--;
        } else {
          post.isliked = true;
          post.likecount++;
        }
      },
      error: (error) => {
        console.error('Error liking post:', error);
      }
    });
  }
}