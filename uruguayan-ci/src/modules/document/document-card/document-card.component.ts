import { Component, Input } from '@angular/core';
import IDocument from '../../../types/IDocument';

@Component({
  selector: 'app-document-card',
  templateUrl: './document-card.component.html',
  styleUrls: ['./document-card.component.css'],
  standalone: false
})

export class DocumentCardComponent {
  @Input() document?: IDocument;
}
