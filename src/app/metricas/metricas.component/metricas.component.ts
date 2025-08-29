import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import dayjs from 'dayjs';
import { UsuarioService, Usuario } from '../../services/usuario.service';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-metricas',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule],
  templateUrl: './metricas.component.html',
  styleUrl: './metricas.component.scss'
})
export class MetricasComponent implements OnInit {
  usuarios: Usuario[] = [];
  total = 0;
  genero = { masculino: 0, feminino: 0, outro: 0 };
  porEstado: Record<string, number> = {};
  faixaEtaria: any = {};
  renda: any = {};
  escolaridade: Record<string, number> = {};

  constructor(private service: UsuarioService) {}

  ngOnInit(): void {
    this.service.getUsuarios().subscribe(data => {
      this.usuarios = data;
      this.calcular();
    });
  }

  private idade(d: string) { return dayjs().diff(dayjs(d), 'year'); }

  private calcular() {
    const U = this.usuarios;
    this.total = U.length;

    this.genero.masculino = U.filter(u => u.genero === 'Masculino').length;
    this.genero.feminino  = U.filter(u => u.genero === 'Feminino').length;
    this.genero.outro     = U.filter(u => u.genero === 'Outro').length;

    this.porEstado = U.reduce((acc, u) => {
      if (!u.estado) return acc;
      acc[u.estado] = (acc[u.estado] ?? 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    const countAge = (min: number, max?: number) =>
      U.filter(u => {
        const i = this.idade(u.dataNascimento);
        return max == null ? i >= min : i >= min && i <= max;
      }).length;

    this.faixaEtaria = {
      'Até 13': countAge(0, 13),
      '14–17': countAge(14, 17),
      '18–24': countAge(18, 24),
      '25–34': countAge(25, 34),
      '35–49': countAge(35, 49),
      '50+':   countAge(50)
    };

    const pct = (n: number) => (this.total ? (n / this.total) * 100 : 0);

    const v = (min: number, max?: number) =>
      U.filter(u => {
        const r = u.renda ?? 0;
        return max == null ? r >= min : r >= min && r <= max;
      }).length;

    const ate1520  = v(0, 1520);
    const ate2999  = v(1520.01, 2999.99);
    const ate4999  = v(3000, 4999.99);
    const ate7999  = v(5000, 7999.99);
    const mais8000 = v(8000);

    this.renda = {
      '≤ 1.520': { q: ate1520,  p: pct(ate1520) },
      '1.520,01–2.999,99': { q: ate2999, p: pct(ate2999) },
      '3.000–4.999,99': { q: ate4999, p: pct(ate4999) },
      '5.000–7.999,99': { q: ate7999, p: pct(ate7999) },
      '≥ 8.000': { q: mais8000, p: pct(mais8000) }
    };

    this.escolaridade = U.reduce((acc, u) => {
      const k = `${u.escolaridade.grau} (${u.escolaridade.situacao})`;
      acc[k] = (acc[k] ?? 0) + 1;
      return acc;
    }, {} as Record<string, number>);
  }
}
