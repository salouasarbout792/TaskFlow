import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  title = 'TaskFlow';
  canDelete = false;

  rename() {
    this.title = 'Mes taches';
    this.canDelete = true;
  }

  delete() {
    this.title = '';
    this.canDelete = false;
  }
}