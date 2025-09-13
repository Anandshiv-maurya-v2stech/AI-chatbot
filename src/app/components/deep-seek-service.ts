import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DeepSeekService {
  headers: HttpHeaders | Record<string, string | string[]> | undefined;

  constructor(private HttpClient: HttpClient) {
    this.headers = new HttpHeaders({
      "Authorization": "Bearer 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",
      "Content-Type": "application/json"
    });

  }

  getResponse(requestToken: any): Observable<any> {
    return this.HttpClient.post<any>("https://openrouter.ai/api/v1/chat/completions", requestToken, { headers: this.headers }).pipe(
      tap((body) => {
        return body;
      }))
  }
}
