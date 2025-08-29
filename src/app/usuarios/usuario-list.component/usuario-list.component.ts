import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { UsuarioService, Usuario } from '../../services/usuario.service';

@Component({
  selector: 'app-usuario-list',
  standalone: true,
  imports: [
    CommonModule, MatTableModule, MatPaginatorModule,
    MatSortModule, MatIconModule, MatButtonModule, MatCardModule
  ],
  templateUrl: './usuario-list.component.html',
  styleUrl: './usuario-list.component.scss'
})
export class UsuarioListComponent implements OnInit {
  displayedColumns = ['nome','email','cidade','estado','renda','acoes'];
  data = new MatTableDataSource<Usuario>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private service: UsuarioService) {}

  ngOnInit(): void {
    this.reload();
  }

  reload() {
    this.service.getUsuarios().subscribe(us => {
      this.data.data = us;
      setTimeout(() => { // garante refs após render
        this.data.paginator = this.paginator;
        this.data.sort = this.sort;
      });
    });
  }

  delete(u: Usuario) {
    if (!u.id) return;
    this.service.deleteUsuario(u.id).subscribe(() => this.reload());
  }
}
