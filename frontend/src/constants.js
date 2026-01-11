// Drawing tool types
export const DRAWING_TOOLS = {
  BRUSH: "BRUSH",
  LINE: "LINE",
  RECTANGLE: "RECTANGLE",
  CIRCLE: "CIRCLE",
  ARROW: "ARROW",
  ERASER: "ERASER",
  TEXT: "TEXT",
};

// Action types for tools
export const ACTION_TYPES = {
    NONE: "NONE",
    DRAWING: "DRAWING",
    ERASING: "ERASING",
    WRITING: "WRITING",
};

// Board action constants
export const BOARD_ACTIONS = {
    CHANGE_TOOL: "CHANGE_TOOL",
    DRAW_DOWN: "DRAW_DOWN",
    DRAW_MOVE: "DRAW_MOVE",
    DRAW_UP: "DRAW_UP",
    ERASE: "ERASE",
    CHANGE_ACTION_TYPE: "CHANGE_ACTION_TYPE",
    CHANGE_TEXT: "CHANGE_TEXT",
    UNDO: "UNDO",
    REDO: "REDO",
    LOAD_BOARD: "LOAD_BOARD",
    REMOTE_START: "REMOTE_START",
    REMOTE_COMMIT: "REMOTE_COMMIT",
    REMOTE_ERASE: "REMOTE_ERASE",
    REMOTE_UPDATE: "REMOTE_UPDATE",
    REMOTE_POINTS: "REMOTE_POINTS",
};

// Arrow configuration
export const ARROW_LENGTH = 20;
export const ELEMENT_ERASE_THRESHOLD = 0.1;

// Color palette (modified values)
export const COLOR_PALETTE = {
    BLACK: "#1a1a1a",
    WHITE: "#ffffff",
    RED: "#e63946",
    GREEN: "#06d6a0",
    BLUE: "#457b9d",
    YELLOW: "#ffbe0b",
    ORANGE: "#fb8500",
    PURPLE: "#8338ec",
};

// Toolbox action types
export const TOOLBOX_ACTIONS = {
    CHANGE_STROKE: "CHANGE_STROKE",
    CHANGE_FILL: "CHANGE_FILL",
    CHANGE_SIZE: "CHANGE_SIZE",
};

// Tools that support fill
export const FILL_TOOL_TYPES = [
  DRAWING_TOOLS.RECTANGLE,
  DRAWING_TOOLS.CIRCLE
];

// Tools that support stroke
export const STROKE_TOOL_TYPES = [
  DRAWING_TOOLS.BRUSH,
  DRAWING_TOOLS.LINE,
  DRAWING_TOOLS.RECTANGLE,
  DRAWING_TOOLS.CIRCLE,
  DRAWING_TOOLS.ARROW,
  DRAWING_TOOLS.TEXT,
];

// Tools that support size adjustment
export const SIZE_TOOL_TYPES = [
  DRAWING_TOOLS.LINE,
  DRAWING_TOOLS.RECTANGLE,
  DRAWING_TOOLS.CIRCLE,
  DRAWING_TOOLS.ARROW,
  DRAWING_TOOLS.TEXT,
];

// Backward compatibility exports
export const TOOL_ITEMS = DRAWING_TOOLS;
export const TOOL_ACTION_TYPES = ACTION_TYPES;
export const COLORS = COLOR_PALETTE;
