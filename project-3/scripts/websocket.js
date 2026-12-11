export class GameSocket {
  constructor({ url, onOpen, onMessage, onConnectionChange, onError, reconnectDelay = 3000 }) {
    this.url = url;
    this.onOpen = onOpen;
    this.onMessage = onMessage;
    this.onConnectionChange = onConnectionChange;
    this.onError = onError;
    this.reconnectDelay = reconnectDelay;

    this.socket = null;
    this.reconnectTimer = null;
    this.shouldReconnect = true;
  }

  connect() {
    if (this.socket?.readyState === WebSocket.CONNECTING || this.socket?.readyState === WebSocket.OPEN) {
      return;
    }

    this.clearReconnectTimer();
    this.onConnectionChange("connecting");

    try {
      this.socket = new WebSocket(this.url);
    } catch (error) {
      this.handleConnectionFailure(error);
      return;
    }

    this.socket.addEventListener("open", () => {
      this.onConnectionChange("connected");
      this.onOpen();
    });

    this.socket.addEventListener("message", (event) => {
      try {
        const message = JSON.parse(event.data);
        this.onMessage(message);
      } catch {
        this.onError("The server sent an invalid message.");
      }
    });

    this.socket.addEventListener("error", () => {
      this.onConnectionChange("error");
      this.onError("Unable to connect to the game server.");
    });

    this.socket.addEventListener("close", () => {
      this.onConnectionChange("disconnected");
      this.socket = null;

      if (this.shouldReconnect) {
        this.scheduleReconnect();
      }
    });
  }

  send(event, data = {}) {
    if (this.socket?.readyState !== WebSocket.OPEN) {
      throw new Error("The game server is not connected.");
    }

    this.socket.send(JSON.stringify({ event, data }));
  }

  disconnect() {
    this.shouldReconnect = false;
    this.clearReconnectTimer();
    this.socket?.close();
  }

  scheduleReconnect() {
    if (this.reconnectTimer !== null) {
      return;
    }

    this.reconnectTimer = window.setTimeout(() => {
      this.reconnectTimer = null;
      this.connect();
    }, this.reconnectDelay);
  }

  clearReconnectTimer() {
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  handleConnectionFailure(error) {
    this.onConnectionChange("error");
    this.onError(error instanceof Error ? error.message : "Unable to create a WebSocket connection.");
    this.scheduleReconnect();
  }
}
