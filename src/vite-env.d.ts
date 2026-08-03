/// <reference types="vite/client" />

declare module "split-type" {
  type SplitTypeOptions = {
    lineClass?: string;
    types?: string;
  };

  export default class SplitType {
    lines: HTMLElement[] | null;
    constructor(element: HTMLElement, options?: SplitTypeOptions);
    revert(): void;
  }
}
