import { getTeamColor } from "./game-state.js";

const boardGrid = document.querySelector("#board-grid");
const boardScroll = document.querySelector("#board-scroll");
const boardEmpty = document.querySelector("#board-empty");

let renderedBoard = null;
let blockElements = new Map();

export function renderBoard(gameState, { forceFullRender = false } = {}) {
  const board = gameState?.board;
  const blocks = Array.isArray(gameState?.blocks) ? gameState.blocks : [];

  if (!board || !Number.isFinite(board.col) || !Number.isFinite(board.row)) {
    showEmptyBoard();
    return;
  }

  const blockIds = blocks.map((block) => block?.id);
  const boardIsUnchanged =
    renderedBoard &&
    renderedBoard.col === board.col &&
    renderedBoard.row === board.row &&
    renderedBoard.blockIds.length === blockIds.length &&
    renderedBoard.blockIds.every((blockId, index) => blockId === blockIds[index]);
  const lastChanged = gameState.lastedChanged;

  if (!forceFullRender && boardIsUnchanged && lastChanged === null) {
    boardEmpty.classList.add("hidden");
    boardScroll.classList.remove("hidden");
    return;
  }

  if (
    !forceFullRender &&
    boardIsUnchanged &&
    lastChanged &&
    typeof lastChanged.blockId === "string" &&
    (lastChanged.team === null || typeof lastChanged.team === "number")
  ) {
    const element = blockElements.get(lastChanged.blockId);

    if (element) {
      updateBlockTeam(element, lastChanged.team);
      boardEmpty.classList.add("hidden");
      boardScroll.classList.remove("hidden");
      return;
    }
  }

  renderAllBlocks(board, blocks);
}

function renderAllBlocks(board, blocks) {
  boardGrid.replaceChildren();
  blockElements = new Map();
  boardGrid.style.setProperty("--board-columns", String(board.col));
  boardGrid.style.setProperty("--board-rows", String(board.row));

  blocks.forEach((block) => {
    const element = document.createElement("div");
    element.className =
      "territory-block min-h-[4.5rem] rounded-xl border border-white/15 shadow-sm";
    element.id = String(block.elementId ?? "");
    updateBlockTeam(element, block.team);
    if (typeof block.id === "string") {
      blockElements.set(block.id, element);
    }

    boardGrid.append(element);
  });

  renderedBoard = {
    col: board.col,
    row: board.row,
    blockIds: blocks.map((block) => block?.id),
  };
  boardEmpty.classList.add("hidden");
  boardScroll.classList.remove("hidden");
}

function updateBlockTeam(element, team) {
  element.style.backgroundColor = getTeamColor(team);
}

export function showEmptyBoard() {
  boardGrid.replaceChildren();
  blockElements = new Map();
  boardScroll.classList.add("hidden");
  boardEmpty.classList.remove("hidden");
  renderedBoard = null;
}
