import { io } from "socket.io-client";

let socket; 

export const getSocket = ({ token } = {}) => {
    if (!socket) {
        socket = io("https://schutzstaffel-api.onrender.com", {
            transports: ["websocket"],
            autoConnect: false,
            auth: { token },
        });
    }
    return socket;
};
