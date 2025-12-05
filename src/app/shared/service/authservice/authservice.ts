import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface signupRequest{
  username: string;
  email: string;
  password: string;
  phoneNo: number | null;
}


export interface LoginRequest {
  email: string;
  password: string;
}


@Injectable({
  providedIn: 'root',
})
export class Authservice {
  private apiUrl = 'http://localhost:8081'

  constructor(private http: HttpClient){}

 signup(data: LoginRequest): Observable<any>{
    return this.http.post(`${this.apiUrl}/signup`, data, {responseType: 'text'})
  }

  login(data: LoginRequest): Observable<any>{
    return this.http.post(`${this.apiUrl}/login`, data, {responseType: 'text'})
  }
}
