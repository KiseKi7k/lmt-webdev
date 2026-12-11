import { getTeamColor } from "./game-state.js";

const boardGrid = document.querySelector("#board-grid");
const boardScroll = document.querySelector("#board-scroll");
const boardEmpty = document.querySelector("#board-empty");

export function renderBoard(gameState) {
  const board = gameState?.board;
  const blocks = Array.isArray(gameState?.blocks) ? gameState.blocks : [];

  if (!board || !Number.isFinite(board.col) || !Number.isFinite(board.row)) {
    showEmptyBoard();
    return;
  }

  boardGrid.replaceChildren();
  boardGrid.style.setProperty("--board-columns", String(board.col));
  boardGrid.style.setProperty("--board-rows", String(board.row));

  blocks.forEach((block) => {
    const element = document.createElement("div");
    element.className =
      "territory-block min-h-[4.5rem] rounded-xl border border-white/15 shadow-sm";
    element.style.backgroundColor = getTeamColor(block.team);
    element.id = String(block.elementId ?? "");
    element.setAttribute("role", "gridcell");
    element.setAttribute(
      "aria-label",
      `Territory ${block.elementId}, ${block.team === null ? "unclaimed" : `owned by team ${block.team}`}`,
    );

    boardGrid.append(element);
  });

  boardEmpty.classList.add("hidden");
  boardScroll.classList.remove("hidden");
}

export function showEmptyBoard() {
  boardGrid.replaceChildren();
  boardScroll.classList.add("hidden");
  boardEmpty.classList.remove("hidden");
}
