import { HttpErrorResponse } from '@angular/common/http';
import { PostField } from '../models/post-request';
function record(value: unknown): Record<string, unknown> {
return value !== null && typeof value === 'object'
&& !Array.isArray(value)
? value as Record<string, unknown> : {};
}
export function readApiError(error: HttpErrorResponse) {
const body = record(error.error);
const source = record(body['errors']);
const fields: Partial<Record<PostField, string>> = {};
for (const field of ['id', 'title', 'content', 'categoryId'] as const) {
if (typeof source[field] === 'string') fields[field] = source[field];
}
const fallback: Record<number, string> = {
400: 'La demande est invalide. Vérifiez les valeurs.',
404: 'Article introuvable. Rechargez la liste.',
409: 'Cet identifiant est déjà utilisé.'
};
const detail = body['detail'];
const message = error.status === 0
? 'Réponse non reçue. Le résultat de l’écriture est incertain. '
+ 'Vérifiez avant de recommencer.'
: typeof detail === 'string' ? detail
: fallback[error.status] ?? 'Le serveur n’a pas pu traiter la demande.';
return { message, fields };
}