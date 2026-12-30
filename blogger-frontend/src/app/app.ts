import {
Component, DestroyRef, inject, OnInit, signal
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Post } from './models/post';
import { PostService } from './services/post.service';
@Component({
selector: 'app-root',
standalone: true,
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App implements OnInit {
private readonly service = inject(PostService);
private readonly destroyRef = inject(DestroyRef);
readonly posts = signal<Post[]>([]);
readonly loading = signal(true);
readonly error = signal('');
ngOnInit(): void {
this.service.findAll().pipe(
takeUntilDestroyed(this.destroyRef)
).subscribe({
next: (data) => {
this.posts.set(data);
this.loading.set(false);
},
error: () => {
this.error.set('Impossible de charger les articles.');
this.loading.set(false);
}
});
}
}
