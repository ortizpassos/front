import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UsuarioService, Usuario } from '../../services/usuario.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-usuario-form',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule,
    MatFormFieldModule, MatInputModule, MatSelectModule,
    MatButtonModule, MatCardModule, MatSnackBarModule
  ],
  templateUrl: './usuario-form.component.html',
  styleUrl: './usuario-form.component.scss'
})
export class UsuarioFormComponent {
  form: FormGroup;

  graus = [
    'Ensino Fundamental','Ensino Médio','Técnico','Superior',
    'Especialização/MBA','Mestrado','Doutorado'
  ];
  situacoes = ['Em andamento','Concluído','Desistente'];

  constructor(
    private fb: FormBuilder,
    private service: UsuarioService,
    private snack: MatSnackBar
  ) {
    this.form = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      dataNascimento: ['', Validators.required],
      genero: ['', Validators.required],
      renda: [0, [Validators.required, Validators.min(0)]],
      escolaridade: this.fb.group({
        grau: ['', Validators.required],
        situacao: ['', Validators.required]
      }),
      cep: ['', [Validators.required, Validators.pattern(/^\d{5}-?\d{3}$/)]],
      estado: [{ value: '', disabled: true }],
      cidade: [{ value: '', disabled: true }],
      bairro: [{ value: '', disabled: true }],
      logradouro: [{ value: '', disabled: true }]
    });
  }

  buscarCEP() {
    const cep = this.form.get('cep')?.value?.replace(/\D/g, '');
    if (!cep || cep.length !== 8) return;
    this.service.buscarCEP(cep).subscribe((d) => {
      this.form.patchValue({
        estado: d.uf || '',
        cidade: d.localidade || '',
        bairro: d.bairro || '',
        logradouro: d.logradouro || ''
      });
    });
  }

  salvar() {
    if (this.form.invalid) {
      this.snack.open('Preencha os campos obrigatórios corretamente.', 'OK', { duration: 3000 });
      return;
    }

    const payload: Usuario = {
      ...this.form.getRawValue(), // inclui campos disabled
    };

    this.service.addUsuario(payload).subscribe(() => {
      this.snack.open('Usuário salvo!', 'OK', { duration: 2000 });
      this.form.reset();
    });
  }
}
