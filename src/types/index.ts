export interface Post {
  id: number;
  title: string;
  content: string;
  excerpt?: string;
  category?: Category;
  tags?: Tag[];
  createdAt: string;
  updatedAt: string;
}

export interface Category {
  id: number;
  name: string;
  postCount?: number;
}

export interface Tag {
  id: number;
  name: string;
  postCount?: number;
}

export interface GetPostsParams {
  category?: string;
  tag?: string;
  limit?: number;
  page?: number;
  pageSize?: number;
}

export interface PostsResponse {
  posts: Post[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

