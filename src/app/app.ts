import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  imports: [CommonModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {

  protected readonly title = signal('carsite-webapp-demo');

  public carData!: Observable<any[]>;

  constructor(private _HttpClient: HttpClient) {}

  ngOnInit(): void {
    this.getCars();
  }

  getCars(): void {
    this.carData = this._HttpClient.get<any[]>(
      'http://18.206.169.148:30007/car'
    );
  }
}