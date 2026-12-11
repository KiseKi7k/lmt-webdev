export const TEAM_INFO = Object.freeze({
  1: { name: "Maleficent", color: "#7C3AED" },
  2: { name: "Hades", color: "#38BDF8" },
  3: { name: "Evil Queen", color: "#2563EB" },
  4: { name: "Dr. Facilier", color: "#22C55E" },
  5: { name: "Gaston", color: "#EAB308" },
  6: { name: "Ursula", color: "#F97316" },
  7: { name: "Heart Queen / Red Queen", color: "#EF4444" },
  8: { name: "Cruella de Vil", color: "#A855F7" },
});

export const UNCLAIMED_COLOR = "#1a2235";

export function getTeamInfo(team) {
  return TEAM_INFO[team] ?? null;
}

export function getTeamColor(team) {
  return getTeamInfo(team)?.color ?? UNCLAIMED_COLOR;
}

export class GameStateStore {
  constructor() {
    this.state = null;
  }

  update(nextState) {
    if (!nextState || typeof nextState !== "object") {
      throw new TypeError("GAME_STATE data must be an object.");
    }

    this.state = nextState;
  }

  get status() {
    return this.state?.status ?? "NONE";
  }

  get board() {
    return this.state?.board ?? null;
  }

  get blocks() {
    return Array.isArray(this.state?.blocks) ? this.state.blocks : [];
  }

  get isPlaying() {
    return this.status === "PLAYING";
  }
}
