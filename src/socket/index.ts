import { io } from 'socket.io-client';
import { SocketURI } from 'config';

export const socket = io(SocketURI, {
  autoConnect: false,
});

socket.connect();
