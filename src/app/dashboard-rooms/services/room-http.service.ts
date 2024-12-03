import { Injectable } from '@angular/core';
import { Room } from '../../shared/models/room.model';
import { GenericCrudHttpService } from '../../core/services/api/generic-crud-http.service';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class RoomHttpService extends GenericCrudHttpService<Room> {
  private readonly mainPath = 'room';
  constructor() {
    super();
    this.setPath(this.mainPath);
  }

  count(): Observable<any> {
    return this.apiService.get(`room/status-count`);
  }
}
