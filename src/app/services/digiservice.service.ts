import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DigiserviceService {
  private apiUrl = 'https://digimon-api.vercel.app/api/digimon/name/';

  constructor(private http: HttpClient) {}
  getDigimonByName(name: string): Observable<any> {
    const url = `${this.apiUrl}${name}`;
    return this.http.get(url);
  }
}
