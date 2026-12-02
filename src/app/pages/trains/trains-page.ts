import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductCard } from '../../components/product-card/product-card';
import { Footer } from '../../components/footer/footer';
import { Header } from '../../components/header/header';
import { TrainService } from '../../core/services/train.service';
import { Train } from '../../core/models/trains-interface';
import { StationService } from '../../core/services/station.service';
import { Station } from '../../core/models/stations-interface';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  imports: [ProductCard, Footer, Header],
  selector: 'app-trains',
  styleUrl: './trains-page.css',
  templateUrl: './trains-page.html',
})
export class Trains implements OnInit {
  trainService = inject(TrainService);
  stationService = inject(StationService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  trains = signal<Train[]>([]);
  stations = signal<Station[]>([]);
  fromStations = signal<Station[]>([]);
  toStations = signal<Station[]>([]);

  // URL-ში არსებული ფილტრი (სელექტებში სწორი სადგურის მოსანიშნად)
  selectedOrigin = signal('');
  selectedDestination = signal('');

  // URL-ში არსებული ძიების ტექსტი (input-ში საჩვენებლად)
  searchText = signal('');

  ngOnInit() {
    this.loadFromUrl();
    this.displayAllStations();
  }

  displayAllTrains() {
    this.trainService.getAllTrains().subscribe({
      next: (response) => this.trains.set(response.data.items),
    });
  }

  // ძიების ტექსტს ვწერთ URL-ში (?search=...); მატარებლებს ტვირთავს loadFromUrl()
  searchTrainNumber(searchText: string) {
    this.router.navigate(['/trains'], {
      queryParams: { search: searchText.trim() || null },
      queryParamsHandling: 'merge', // ფილტრის პარამეტრები რჩება
      replaceUrl: true, // ყოველი ასო ბრაუზერის ისტორიაში არ ჩაიწეროს
    });
  }

  displayAllStations() {
    this.stationService.getAllStations().subscribe({
      next: (response) => {
        this.stations.set(response.data);
        this.fromStations.set(response.data);
        this.toStations.set(response.data);
      },
    });
  }

  callGetFromStations(id: string) {
    this.stationService.getFromStations(id).subscribe({
      next: (response) => this.fromStations.set(response.data),
    });
  }

  callGetToStations(id: string) {
    this.stationService.getToStations(id).subscribe({
      next: (response) => this.toStations.set(response.data),
    });
  }

  // ფილტრს ვწერთ URL-ში; მატარებლებს ტვირთავს loadFromUrl()
  applyFilter(fromId: string, toId: string) {
    const origin = this.stations().find((station) => station.id === Number(fromId))?.name ?? '';
    const destination = this.stations().find((station) => station.id === Number(toId))?.name ?? '';

    // ცარიელი მნიშვნელობა (null) URL-დან შლის პარამეტრს
    this.router.navigate(['/trains'], {
      queryParams: { origin: origin || null, destination: destination || null },
      queryParamsHandling: 'merge', // ძიების პარამეტრი რჩება
    });
  }

  // ასუფთავებს ფილტრებს და URL-ის ყველა პარამეტრს
  clearFilters() {
    const hasParams = Object.keys(this.route.snapshot.queryParams).length > 0;

    if (hasParams) {
      // პარამეტრების წაშლა თავად გამოიძახებს loadFromUrl()-ს
      this.router.navigate(['/trains']);
    } else {
      this.displayAllTrains();
    }

    this.displayAllStations();
  }

  loadFromUrl() {
    this.route.queryParams.subscribe((params) => {
      const origin = params['origin'] ?? '';
      const destination = params['destination'] ?? '';
      const search = params['search'] ?? '';

      this.selectedOrigin.set(origin);
      this.selectedDestination.set(destination);
      this.searchText.set(search);

      // მარშრუტის ფილტრი API-დან, თუ არჩეულია; სხვა შემთხვევაში ყველა მატარებელი
      const request =
        origin || destination
          ? this.trainService.getFilteredTrains(origin, destination)
          : this.trainService.getAllTrains();

      request.subscribe({
        next: (response) => {
          // ნომრით ძიება ვრცელდება მიღებულ სიაზე
          const items = search
            ? response.data.items.filter((train) => String(train.number).startsWith(search))
            : response.data.items;
          this.trains.set(items);
        },
      });
    });
  }
}
