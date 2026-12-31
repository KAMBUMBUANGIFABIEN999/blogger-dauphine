import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { finalize, forkJoin } from 'rxjs';
import { Category, Post } from './models/post';
import { PostField, UpdatePostRequest } from './models/post-request';
import { PostService } from './services/post.service';
import { readApiError } from './services/api-error';
import { nonBlank, positiveInteger } from './validators/post.validators';
@Component({
selector: 'app-root',
standalone: true,
imports: [ReactiveFormsModule],
templateUrl: './app.html',
styleUrl: './app.css'
})
export class App implements OnInit {
private readonly service = inject(PostService);
private readonly destroyRef = inject(DestroyRef);
private readonly fb = inject(FormBuilder);
readonly posts = signal<Post[]>([]);
readonly categories = signal<Category[]>([]);
readonly loading = signal(false);
readonly saving = signal(false);
readonly readError = signal('');
readonly actionError = signal('');
readonly success = signal('');
readonly editingId = signal<number | null>(null);
readonly deleteTarget = signal<Post | null>(null);
readonly serverErrors = signal<Partial<Record<PostField, string>>>({});
readonly form = this.fb.group({
id: this.fb.control<number | null>(null, [
Validators.required, positiveInteger
]),
title: this.fb.nonNullable.control('', [
nonBlank, Validators.maxLength(500)
]),
content: this.fb.nonNullable.control('', [nonBlank]),
categoryId: this.fb.control<number | null>(null, [
Validators.required, positiveInteger
])
});
ngOnInit(): void { this.reload(); }
reload(): void {
if (this.loading() || this.saving()) return;
this.clearMessages();
this.loading.set(true);
this.readError.set('');
this.deleteTarget.set(null);
forkJoin({
posts: this.service.findAll(),
categories: this.service.findCategories()
}).pipe(
finalize(() => this.loading.set(false)),
takeUntilDestroyed(this.destroyRef)
).subscribe({
next: (data) => {
this.posts.set(data.posts);
this.categories.set(data.categories);
},
error: () => this.readError.set(
'Chargement impossible. Vérifiez le backend et les deux routes GET.'
)
});
}
edit(post: Post): void {
if (this.saving() || this.loading() || this.readError()) return;
this.clearMessages();
this.deleteTarget.set(null);
this.editingId.set(post.id);
this.form.reset({
id: post.id, title: post.title,
content: post.content, categoryId: post.category.id
});
this.form.controls.id.disable();
}
newPost(): void {
if (this.saving()) return;
this.resetForm();
this.clearMessages();
this.deleteTarget.set(null);
}
private resetForm(): void {
this.editingId.set(null);
this.form.controls.id.enable();
this.form.reset({ id: null, title: '', content: '', categoryId: null });
}
save(): void {
if (this.saving() || this.loading() || this.readError()) return;
this.clearMessages();
this.deleteTarget.set(null);
this.form.markAllAsTouched();
if (this.form.invalid) return;
const value = this.form.getRawValue();
if (value.id === null || value.categoryId === null) return;
const request: UpdatePostRequest = {
title: value.title, content: value.content,
categoryId: value.categoryId
};
const id = this.editingId();
const operation = id === null
? this.service.create({ id: value.id, ...request })
: this.service.update(id, request);
this.saving.set(true);
operation.pipe(
finalize(() => this.saving.set(false)),
takeUntilDestroyed(this.destroyRef)
).subscribe({
next: (post) => {
this.posts.update((list) => [
...list.filter((item) => item.id !== post.id), post
].sort((a, b) => a.id - b.id));
this.success.set(id === null ? 'Article créé.' : 'Article modifié.');
this.resetForm();
},
error: (error: HttpErrorResponse) => this.showError(error)
});
}
askDelete(post: Post): void {
if (this.saving() || this.loading() || this.readError()) return;
this.clearMessages();
this.deleteTarget.set(post);
}
cancelDelete(): void {
if (!this.saving()) this.deleteTarget.set(null);
}
confirmDelete(): void {
const post = this.deleteTarget();
if (!post || this.saving() || this.loading() || this.readError()) return;
this.clearMessages();
this.saving.set(true);
this.service.delete(post.id).pipe(
finalize(() => this.saving.set(false)),
takeUntilDestroyed(this.destroyRef)
).subscribe({
next: () => {
this.posts.update((list) => list.filter((item) => item.id !== post.id));
if (this.editingId() === post.id) this.resetForm();
this.deleteTarget.set(null);
this.success.set('Article supprimé.');
},
error: (error: HttpErrorResponse) => this.showError(error)
});
}
fieldError(field: PostField): string {
const server = this.serverErrors()[field];
if (server) return server;
const control = this.form.controls[field];
if (!control.touched || !control.invalid) return '';
if (control.hasError('maxlength')) return '500 caractères maximum.';
if (control.hasError('nonBlank')) return 'Ce champ ne peut pas être vide.';
return 'Un entier de 1 à 2147483647 est obligatoire.';
}
clearServerErrors(): void { this.serverErrors.set({}); }
private clearMessages(): void {
this.success.set('');
this.actionError.set('');
this.serverErrors.set({});
}
private showError(error: HttpErrorResponse): void {
const problem = readApiError(error);
this.actionError.set(problem.message);
this.serverErrors.set(problem.fields);
}
}
