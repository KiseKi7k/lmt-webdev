import { playerConfig } from "../config.js";
import { GameStateStore } from "./game-state.js";
import { renderBoard, showEmptyBoard } from "./board.js";
import {
  clearCaptureInput,
  getCaptureElementId,
  initializePlayerInfo,
  setCaptureFeedback,
  setConnectionStatus,
  updateGameUi,
  updateTimer,
} from "./ui.js";
import { GameSocket } from "./websocket.js";

const gameStateStore = new GameStateStore();
const captureForm = document.querySelector("#capture-form");

let connected = false;
let registered = false;
let timerInterval = null;
let forceFullBoardRender = true;

function updateUi() {
  updateGameUi(gameStateStore.state, { connected, registered });
}

function handleConnectionChange(status) {
  connected = status === "connected";

  if (!connected) {
    registered = false;
  }

  setConnectionStatus(status);
  updateUi();
}

function handleOpen() {
  registered = false;
  forceFullBoardRender = true;
  gameSocket.send("JOIN_GAME", {
    name: playerConfig.name,
    team: playerConfig.team,
  });
}

function handleMessage(message) {
  if (!message || typeof message.event !== "string") {
    setCaptureFeedback("The server returned an unsupported message.", "error");
    return;
  }

  switch (message.event) {
    case "JOIN_GAME_RESULT":
      handleJoinResult(message.data);
      break;
    case "GAME_STATE":
      handleGameState(message.data);
      break;
    case "CAPTURE_RESULT":
      handleCaptureResult(message.data);
      break;
    case "ERROR":
      setCaptureFeedback(message.data?.message ?? "The server returned an error.", "error");
      break;
    default:
      break;
  }
}

function handleJoinResult(result) {
  if (!result?.success || typeof result.playerId !== "string") {
    registered = false;
    setCaptureFeedback(result?.message ?? "Unable to register this player.", "error");
    updateUi();
    return;
  }

  registered = true;
  setCaptureFeedback("Registered successfully.", "success");
  gameSocket.send("GET_GAME_STATE");
  updateUi();
}

function handleGameState(nextState) {
  try {
    gameStateStore.update(nextState);
    renderBoard(gameStateStore.state, { forceFullRender: forceFullBoardRender });
    forceFullBoardRender = false;
    updateUi();
    startTimer();
  } catch (error) {
    setCaptureFeedback(error instanceof Error ? error.message : "The game state was invalid.", "error");
  }
}

function handleCaptureResult(result) {
  if (result?.success) {
    setCaptureFeedback(result.message ?? "Block captured successfully.", "success");
    clearCaptureInput();
    return;
  }

  setCaptureFeedback(result?.message ?? "The block could not be captured.", "error");
}

function handleCapture(event) {
  event.preventDefault();

  const elementId = getCaptureElementId();
  if (!elementId) {
    setCaptureFeedback("Enter a territory element ID.", "error");
    return;
  }

  if (!connected || !registered || !gameStateStore.isPlaying) {
    setCaptureFeedback("Captures are unavailable right now.", "error");
    return;
  }

  try {
    gameSocket.send("CAPTURE_BLOCK", { elementId });
    setCaptureFeedback("Sending capture request…");
  } catch (error) {
    setCaptureFeedback(error instanceof Error ? error.message : "Unable to send the capture request.", "error");
  }
}

function startTimer() {
  window.clearInterval(timerInterval);

  if (!gameStateStore.isPlaying || !Number.isFinite(gameStateStore.state?.endTime)) {
    timerInterval = null;
    return;
  }

  timerInterval = window.setInterval(() => {
    if (gameStateStore.isPlaying && Number.isFinite(gameStateStore.state?.endTime)) {
      updateTimer(gameStateStore.state.endTime);
    } else {
      window.clearInterval(timerInterval);
      timerInterval = null;
    }
  }, 1000);
}

const gameSocket = new GameSocket({
  url: playerConfig.wsUrl,
  onOpen: handleOpen,
  onMessage: handleMessage,
  onConnectionChange: handleConnectionChange,
  onError: (message) => setCaptureFeedback(message, "error"),
});

initializePlayerInfo(playerConfig);
showEmptyBoard();
updateUi();
captureForm.addEventListener("submit", handleCapture);

gameSocket.connect();
