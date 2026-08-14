import * as THREE from 'three'

export function rectangle(x: number = 0, y:number = 0, width: number = 1, height: number = 1, scene: THREE.Scene): void {
    const material = new THREE.LineBasicMaterial( {
      color: 0xffffff
    } );
    
    const points: THREE.Vector3[] = [];
  
    points.push( new THREE.Vector3(
    width + x, y, 0) );
    points.push( new THREE.Vector3(
    width + x, height + y, 0) );
    points.push( new THREE.Vector3(
    x, height + y, 0 ) );
    points.push( new THREE.Vector3(
    x, y, 0) );
    points.push( new THREE.Vector3(
    width + x, y , 0 ) );
  
    const geometry = new THREE.BufferGeometry().setFromPoints( points );
  
    const line = new THREE.Line(
      geometry, material
    )
  
    scene.add( line );
  }

  export function line(x0: number, xf: number, y0: number, yf: number, scene: THREE.Scene){
    const material = new THREE.LineBasicMaterial({ color: 0xffffff });
    
    const points: THREE.Vector3[] = [];
    points.push( new THREE.Vector3(
    x0, y0, 0) );
    points.push( new THREE.Vector3(
    xf, yf, 0 ) );

    const geometry = new THREE.BufferGeometry().setFromPoints( points );

    const line = new THREE.Line(
        geometry, material
    );

    scene.add(line)
  }
  
  export function circle(x:number = 0, y: number = 0, radius: number = 1, scene: THREE.Scene): void {
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const geometry = new THREE.CircleGeometry( radius );
    const circle = new THREE.Mesh( geometry, material );
    circle.position.set( x, y, 0 );
  
    scene.add(circle);
  }