import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { GraphModelComponent } from '../GraphLinksModel/GraphLinkModel.component';
@NgModule({
  imports: [BrowserModule, FormsModule],
  declarations: [AppComponent, GraphModelComponent],
  bootstrap: [AppComponent],
})
export class AppModule {}
