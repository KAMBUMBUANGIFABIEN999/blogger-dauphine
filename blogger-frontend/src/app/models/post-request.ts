export interface UpdatePostRequest {
title: string;
content: string;
categoryId: number;
}
export interface CreatePostRequest extends UpdatePostRequest {
id: number;
}
export type PostField = 'id' | 'title' | 'content' | 'categoryId';