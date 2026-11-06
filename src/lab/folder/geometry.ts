export const SCENE_WIDTH = 540;
export const SCENE_HEIGHT = 372;
export const FOLD_Y = 340;

export const FOLDER_LEFT = 50;
export const FOLDER_WIDTH = 440;

export const BACK_TOP = 92;
export const BACK_HEIGHT = FOLD_Y - BACK_TOP;
export const FRONT_HEIGHT = 140;
export const FRONT_TOP = FOLD_Y - FRONT_HEIGHT;

export const SHEET_TOP = 132;

const TAB_LEFT = 24;
const TAB_RIGHT = 170;
const TAB_HEIGHT = 28;

export const BACK_PATH = [
  `M 0 ${BACK_HEIGHT}`,
  `L 0 ${TAB_HEIGHT + 12} Q 0 ${TAB_HEIGHT} 12 ${TAB_HEIGHT}`,
  `L ${TAB_LEFT - 6} ${TAB_HEIGHT} Q ${TAB_LEFT} ${TAB_HEIGHT} ${TAB_LEFT + 2} ${TAB_HEIGHT - 6}`,
  `L ${TAB_LEFT + 8} 6 Q ${TAB_LEFT + 10} 0 ${TAB_LEFT + 18} 0`,
  `L ${TAB_RIGHT - 18} 0 Q ${TAB_RIGHT - 10} 0 ${TAB_RIGHT - 8} 6`,
  `L ${TAB_RIGHT - 2} ${TAB_HEIGHT - 6} Q ${TAB_RIGHT} ${TAB_HEIGHT} ${TAB_RIGHT + 8} ${TAB_HEIGHT}`,
  `L ${FOLDER_WIDTH - 12} ${TAB_HEIGHT} Q ${FOLDER_WIDTH} ${TAB_HEIGHT} ${FOLDER_WIDTH} ${TAB_HEIGHT + 12}`,
  `L ${FOLDER_WIDTH} ${BACK_HEIGHT} Z`,
].join(" ");

export const FRONT_PATH = [
  `M 0 ${FRONT_HEIGHT}`,
  `L 0 12 Q 0 0 12 0`,
  `L ${FOLDER_WIDTH - 12} 0 Q ${FOLDER_WIDTH} 0 ${FOLDER_WIDTH} 12`,
  `L ${FOLDER_WIDTH} ${FRONT_HEIGHT} Z`,
].join(" ");
