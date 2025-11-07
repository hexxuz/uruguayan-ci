import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DocumentCardComponent } from './document-card/document-card.component';
import { DocumentFormComponent } from './document-form/document-form.component';
import { FormsModule } from '@angular/forms';
import { DocumentNumberPipe } from './pipes/document-number.pipe';

@NgModule({
  declarations: [
    DocumentCardComponent,
    DocumentFormComponent,
    DocumentNumberPipe
  ],
  imports: [
    CommonModule,
    FormsModule
  ],
  exports: [
    DocumentCardComponent,
    DocumentFormComponent
  ]
})
export class DocumentModule { }
