import type { Group, Texture } from 'three';

/** Native geometry uses decimetres; local forward is +Z and up is +Y. */
export function createPhantom(options?: { badgeTexture?: Texture | null }): Group;

/** Release the geometries, materials and textures owned by this instance. */
export function disposePhantom(drone: Group): void;

/** Merge static surfaces while preserving the drone's display animation parts. */
export function optimizePhantom(drone: Group): Group;
