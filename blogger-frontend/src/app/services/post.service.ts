import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post } from '../models/post';
@Injectable({ providedIn: 'root' })
export class PostService {
private readonly http = inject(HttpClient);
private readonly url = 'http://localhost:8080/api/posts';
findAll(): Observable<Post[]> {
return this.http.get<Post[]>(this.url);
}
}