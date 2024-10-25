import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { environment } from '../environments/environment.development';
import { lastValueFrom } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit{
  title = 'RailwayTestFrontend';
  httpClient = inject(HttpClient)
  private baseUrl = environment.baseUrl;

  public countries = [];


  async ngOnInit(): Promise<void> {
    this.countries = await lastValueFrom(this.fetchCountries());
  }


  fetchCountries() {
    return this.httpClient
      .get<any>(`${this.baseUrl}countries`)
  }
}
