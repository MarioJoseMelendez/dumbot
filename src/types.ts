export type Vertex = {
  x: number;
  y: number;
}

export interface MapEditor {
  drawVertex(vertex: Vertex): void;
  connectVertex(a: Vertex, b: Vertex): void;
}
