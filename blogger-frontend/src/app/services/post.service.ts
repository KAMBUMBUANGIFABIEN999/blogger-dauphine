import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category, Post } from '../models/post';
import { CreatePostRequest, UpdatePostRequest } from '../models/post-request';
@Injectable({ providedIn: 'root' })
export class PostService {
private readonly http = inject(HttpClient);
private readonly api = 'http://localhost:8080/api';
findAll(): Observable<Post[]> {
return this.http.get<Post[]>(`${this.api}/posts`);
}
findCategories(): Observable<Category[]> {
return this.http.get<Category[]>(`${this.api}/categories`);
}
create(request: CreatePostRequest): Observable<Post> {
return this.http.post<Post>(`${this.api}/posts`, request);
}
update(id: number, request: UpdatePostRequest): Observable<Post> {
return this.http.put<Post>(`${this.api}/posts/${id}`, request);
}
delete(id: number): Observable<void> {
return this.http.delete<void>(`${this.api}/posts/${id}`);
}
}
