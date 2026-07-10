import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Seatassignment } from "./seatassignment/seatassignment";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Seatassignment],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('seat-assignment');
}
