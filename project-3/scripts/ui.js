import { getTeamInfo, getTeamColor } from "./game-state.js";

const elements = {
  playerName: document.querySelector("#player-name"),
  teamName: document.querySelector("#team-name"),
  teamColor: document.querySelector("#team-color"),
  connectionStatus: document.querySelector("#connection-status"),
  connectionDot: document.querySelector("#connection-dot"),
  gameStatus: document.querySelector("#game-status"),
  gameMessage: document.querySelector("#game-message"),
  timer: document.querySelector("#timer"),
  timerValue: document.querySelector("#timer-value"),
  captureInput: document.querySelector("#element-id"),
  captureButton: document.querySelector("#capture-button"),
  captureFeedback: document.querySelector("#capture-feedback"),
};

const connectionLabels = {
  connecting: "Connecting",
  connected: "Connected",
  disconnected: "Disconnected",
  error: "Connection error",
};

const connectionColors = {
  connecting: "bg-amber-400",
  connected: "bg-emerald-400",
  disconnected: "bg-slate-400",
  error: "bg-red-400",
};

const statusMessages = {
  NONE: "No game has been created yet.",
  WAITING: "The game is ready. Waiting for the game master to start it.",
  PLAYING: "The game is live. Enter a territory element ID to capture it.",
  ENDED: "The game has ended. The final board is shown above.",
};

const statusStyles = {
  NONE: "border-slate-600 bg-slate-800 text-slate-300",
  WAITING: "border-amber-500/40 bg-amber-500/10 text-amber-300",
  PLAYING: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
  ENDED: "border-red-500/40 bg-red-500/10 text-red-300",
};

export function initializePlayerInfo(playerConfig) {
  const team = getTeamInfo(playerConfig.team);

  elements.playerName.textContent = playerConfig.name;
  elements.teamName.textContent = team ? `${playerConfig.team} · ${team.name}` : `Team ${playerConfig.team}`;
  elements.teamColor.style.backgroundColor = getTeamColor(playerConfig.team);
}

export function setConnectionStatus(status) {
  elements.connectionStatus.textContent = connectionLabels[status] ?? "Disconnected";
  elements.connectionDot.className = `h-2.5 w-2.5 rounded-full ${connectionColors[status] ?? connectionColors.disconnected}`;
}

export function updateGameUi(gameState, { connected, registered }) {
  const status = gameState?.status ?? "NONE";
  const canCapture = connected && registered && status === "PLAYING";

  elements.gameStatus.textContent = status;
  elements.gameStatus.className = `rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${statusStyles[status] ?? statusStyles.NONE}`;
  elements.gameMessage.textContent = statusMessages[status] ?? statusMessages.NONE;
  elements.captureInput.disabled = !canCapture;
  elements.captureButton.disabled = !canCapture;

  if (status === "PLAYING" && Number.isFinite(gameState?.endTime)) {
    elements.timer.classList.remove("hidden");
    updateTimer(gameState.endTime);
  } else {
    elements.timer.classList.add("hidden");
    elements.timerValue.textContent = "00:00";
  }
}

export function updateTimer(endTime) {
  const remainingMilliseconds = Math.max(0, endTime - Date.now());
  const totalSeconds = Math.ceil(remainingMilliseconds / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  elements.timerValue.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

export function setCaptureFeedback(message, type = "neutral") {
  const colors = {
    neutral: "text-muted",
    success: "text-emerald-300",
    error: "text-red-300",
  };

  elements.captureFeedback.className = `mt-3 min-h-5 text-sm ${colors[type] ?? colors.neutral}`;
  elements.captureFeedback.textContent = message;
}

export function getCaptureElementId() {
  return elements.captureInput.value.trim();
}

export function clearCaptureInput() {
  elements.captureInput.value = "";
}
