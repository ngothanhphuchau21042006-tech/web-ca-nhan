import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;
  private url = 'http://localhost:3000';

  constructor() {
    this.socket = io(this.url);
  }

  joinRoom(userId: string) {
    this.socket.emit('join', userId);
  }

  onOrderStatusUpdated(): Observable<any> {
    return new Observable(observer => {
      this.socket.on('orderStatusUpdated', (data) => {
        observer.next(data);
      });
    });
  }
}
