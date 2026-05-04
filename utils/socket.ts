import { io } from "socket.io-client";

const SOCKET_URL = "http://192.168.1.38:4000"; // change for device

export const socket = io(SOCKET_URL, {
    transports: ["websocket"],
});

// connect log
socket.on("connect", () => {
    console.log("Connected:", socket.id);
});