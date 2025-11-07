import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { DocumentModule } from '../modules/document/document.module';
import IDocument from '../types/IDocument';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DocumentModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  document?: IDocument = {
    birthDate: new Date('1990-01-01'),
    number: 12345678,
    firstName: 'Juan',
    middleName: 'Carlos',
    lastName: 'Pérez',
    secondLastName: 'González',
    issueDate: new Date('2010-01-01'),
    expiryDate: new Date('2025-01-01'),
    nationality: 'Uruguaya',
    birthPlace: 'Montevideo/URY',
  };
}
