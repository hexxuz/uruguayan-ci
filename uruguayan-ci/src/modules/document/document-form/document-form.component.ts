import { Component, Input } from '@angular/core';
import IDocument from '../../../types/IDocument';

@Component({
  selector: 'app-document-form',
  templateUrl: './document-form.component.html',
  styleUrls: ['./document-form.component.css'],
  standalone: false
})

export class DocumentFormComponent {
  @Input() document?: IDocument;
}
