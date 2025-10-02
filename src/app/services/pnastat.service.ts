import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pnastat } from '../models/pnastat.model';
import { fixData } from '../components/pnastat-list/data';
import { of } from 'rxjs'; //pro nahradu dat z BE souborem s daty

const baseUrl = 'http://localhost:8080/api/pnastat';

@Injectable({
  providedIn: 'root'
})
export class PnastatService {

  constructor(private http: HttpClient) { }
  
  hladinyList: Pnastat[] = fixData;

  getAll(): Observable<Pnastat[]> {
    //return this.http.get<Pnastat[]>(baseUrl);
    return of(this.hladinyList);
  }

  get(id: any): Observable<Pnastat> {
    //return this.http.get(`${baseUrl}/${id}`);
    return of(this.hladinyList.filter((Pnastat) => Pnastat?.id_hladiny.includes(id),)[0]);
  }
/*
  create(data: any): Observable<any> {
    return this.http.post(baseUrl, data);
  }

  update(id: any, data: any): Observable<any> {
    return this.http.put(`${baseUrl}/${id}`, data);
  }

  delete(id: any): Observable<any> {
    return this.http.delete(`${baseUrl}/${id}`);
  }

  deleteAll(): Observable<any> {
    return this.http.delete(baseUrl);
  }

  findByTitle(title: any): Observable<Tutorial[]> {
    return this.http.get<Tutorial[]>(`${baseUrl}?title=${title}`);
  }*/
}
