import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export type Genero = 'Masculino' | 'Feminino' | 'Outro';
export type Situacao = 'Em andamento' | 'Concluído' | 'Desistente';

export interface Usuario {
  id?: number;
  nome: string;
  email: string;
  dataNascimento: string; // ISO (yyyy-MM-dd)
  genero: Genero;
  renda: number;
  escolaridade: {
    grau: 'Ensino Fundamental' | 'Ensino Médio' | 'Técnico' | 'Superior' |
          'Especialização/MBA' | 'Mestrado' | 'Doutorado';
    situacao: Situacao;
  };
  cep: string;
  estado: string;
  cidade: string;
  bairro: string;
  logradouro: string;
}

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private apiUrl = 'http://localhost:3000/usuarios';
  private viaCepUrl = 'https://viacep.com.br/ws';

  constructor(private http: HttpClient) {}

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(this.apiUrl);
  }
  addUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(this.apiUrl, usuario);
  }
  updateUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/${usuario.id}`, usuario);
  }
  deleteUsuario(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  buscarCEP(cep: string): Observable<any> {
    return this.http.get(`${this.viaCepUrl}/${cep}/json/`);
  }
}
