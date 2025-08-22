import { Injectable } from '@angular/core';
import * as go from 'gojs';

@Injectable({
  providedIn: 'root',
})
export class GojsService {
  public go = go;
}
