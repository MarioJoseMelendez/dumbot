import * as THREE from 'three';
import { Vertex, MapEditor } from './types.js'
import { circle, line } from './render.js'

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set( 0, 0, 34 );
camera.lookAt(0, 0, 0 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize(
  window.innerWidth,
  window.innerHeight,
);

document.body.appendChild( 
  renderer.domElement );

const mapEditor: MapEditor = {
  drawVertex(vertex: Vertex){
    circle(vertex.x, vertex.y, 2, scene);
  },

  connectVertex(a: Vertex, b: Vertex){
    line(a.x, b.x, a.y, b.y, scene);
  }
}

const vertex:Vertex = {x: 2, y: 2}
mapEditor.drawVertex(vertex);

renderer.render( scene, camera );

