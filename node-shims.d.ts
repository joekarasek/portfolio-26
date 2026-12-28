declare module "node:fs/promises" {
  export function copyFile(src: string, dest: string): Promise<void>;
}

declare module "node:path" {
  export function join(...paths: string[]): string;
}
