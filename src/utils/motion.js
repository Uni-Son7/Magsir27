export const EASE_SILK = [0.22, 1, 0.36, 1];
export const EASE_CURTAIN = [0.76, 0, 0.24, 1];

export function revealTrigger(play, amount = 0.4) {
  if (play === undefined) {
    return { initial: "hidden", whileInView: "visible", viewport: { once: true, amount } };
  }
  return { initial: "hidden", animate: play ? "visible" : "hidden" };
}
