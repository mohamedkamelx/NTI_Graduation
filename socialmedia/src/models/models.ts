export interface User {
  _id:string;
  username: string;
  profileImg?:string;
  password?: string;
  __v?: number;
}


export interface Like {
  _id: string;
  userId: string;
  postId: string;
  __v: number;
}

export interface CommentObj {
  _id: string;
  userId: User;
  postId: string;
  text: string;
  sharetime: string; // or Date
  __v?: number;
}
export interface Post {
  _id: string;
  text: string;
  userId: User;
  sharetime: string; 
  __v: number;
  post_image?:string;
  isliked: boolean;
  comments: CommentObj[];
  likecount: number;
  commentscount: number;
}
