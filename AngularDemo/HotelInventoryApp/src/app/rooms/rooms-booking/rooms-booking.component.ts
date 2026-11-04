import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs/internal/Observable';
import { map } from 'rxjs/internal/operators/map';

@Component({
  selector: 'hinv-rooms-booking',
  templateUrl: './rooms-booking.component.html',
  styleUrls: ['./rooms-booking.component.scss'],
})
export class RoomsBookingComponent implements OnInit {
  #id: string | null = null;

  id: number = 0;
  id$!: Observable<number>;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    //Snapshot approach to get the room ID from route parameter s
    //this.id = this.route.snapshot.params['id'];

    //Rxjs Approach Via Async Pipe
    this.id$ = this.route.params.pipe(map((params) => params['id']));

    // Subscribe to route parameters to get the room ID
    //this.route.paramMap.subscribe((params) => { this.id = params.get('id'); });
  }
}
