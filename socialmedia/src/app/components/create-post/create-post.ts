import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CreatePostServ } from '../../services/create-post';
import { PostService } from '../../services/posts';

@Component({
  selector: 'app-create-post',
  standalone: false,
  templateUrl: './create-post.html',
  styleUrl: './create-post.css'
})
export class CreatePost {
  constructor(
    private _createService: CreatePostServ,
    private _addPost: PostService,
    private router: Router
  ) {}

  postForm: FormGroup = new FormGroup({
    txt: new FormControl('', [Validators.required]),
    img: new FormControl('', [])
  });

  async submitPostForm(form: FormGroup): Promise<void> {
    if (form.invalid) {
      form.markAllAsTouched();
      return;
    }

    try {
      const res = await this._createService.create(form.value.txt,form.value.img);
      this._addPost.newpost(res);
      this.router.navigate(['/']);
    } catch (error: any) {
      console.error('Post creation failed:', error);
    }
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}