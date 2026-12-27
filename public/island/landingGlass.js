import * as T from '../three.module.min.js'
// The recessed landing has two stationary side panes and an open central
// passage. A single cropped reflection covers both panes, from either side.
export function landingLens(lens, entry, eye, projection) {
  // A right-wall hatch uses the same camera in a quarter-turned frame.
  // Its local horizontal and normal axes are room +Z and -X.
  const normal = entry.rightWall ? -eye.x : eye.z
  const across = entry.rightWall ? eye.z : eye.x
  const delta = normal + entry.door
  if (Math.abs(delta) < 0.04) return false
  const towardStreet = delta > 0
  const x = across - (entry.x ?? 0)
  projection(lens, towardStreet ? -x : x, eye.y - entry.rise, Math.abs(delta), entry.width, entry.height ?? 2.18, 22)
  if (entry.rightWall) lens.position.set(entry.door + delta, eye.y, across)
  else lens.position.set(across, eye.y, -entry.door - delta)
  lens.rotation.y = (towardStreet ? Math.PI : 0) - (entry.rightWall ? Math.PI / 2 : 0)
  lens.updateMatrixWorld()
  return true
}
export function landingGlass(entry, space, phone, projection) {
  const resolution = phone ? 160 : 288
  const target = new T.WebGLRenderTarget(2 * resolution, resolution, { colorSpace: T.SRGBColorSpace })
  const gap = entry.gap ?? 0.772
  const center = entry.gapCenter ?? 0
  const height = entry.height ?? 2.18
  const shape = new T.PlaneGeometry(entry.width, height, 3, 1)
  for (let i = 0; i < 8; i++) {
    const x = [-entry.width / 2, center - gap, center + gap, entry.width / 2][i % 4]
    shape.attributes.position.setX(i, x)
    shape.attributes.uv.setX(i, 0.5 + x / entry.width)
  }
  shape.setIndex([0, 4, 1, 4, 5, 1, 2, 6, 3, 6, 7, 3])
  const pane = new T.Mesh(
    shape,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      uniforms: { reflection: { value: target.texture } },
      vertexShader: `
 varying vec2 coord;
 varying vec3 eye;
 void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  eye=cameraPosition-p.xyz;
  ${entry.rightWall ? 'eye=vec3(eye.z,eye.y,-eye.x);' : ''}
  coord=uv;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,
      fragmentShader: `
 varying vec2 coord;
 varying vec3 eye;
 uniform sampler2D reflection;
 void main(){
  vec2 p=coord;
  if(eye.z>0.)p.x=1.-p.x;
  float f=.045+.955*pow(1.-abs(normalize(eye).z),5.);
  gl_FragColor=vec4(texture2D(reflection,p).rgb,2.*f/(1.+f));
  #include <colorspace_fragment>
 }`,
    }),
  )
  pane.material.forceSinglePass = true
  if (entry.rightWall) {
    pane.rotation.y = -Math.PI / 2
    pane.position.set(entry.door, entry.rise + height / 2, entry.x)
  } else pane.position.set(entry.x ?? 0, entry.rise + height / 2, -entry.door)
  space.scene.add(pane)
  const lens = new T.PerspectiveCamera(),
    vp = new T.Matrix4(),
    frustum = new T.Frustum(),
    last = new T.Vector3()
  let due = 0
  return {
    draw(renderer, camera, enabled, street) {
      pane.visible = false
      if (!enabled) return
      camera.updateMatrixWorld()
      frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse))
      if (!frustum.intersectsObject(pane) || !landingLens(lens, entry, camera.position, projection)) return
      const now = performance.now()
      if (now >= due || last.distanceToSquared(camera.position) > 0.0001) {
        const restore = renderer.getRenderTarget(),
          shadow = renderer.shadowMap.needsUpdate
        try {
          if (!entry.indoor && (entry.rightWall || camera.position.z > -entry.door)) street?.(lens)
          renderer.setRenderTarget(target)
          renderer.render(space.scene, lens)
          due = now + (phone ? 166 : 83)
          last.copy(camera.position)
        } finally {
          renderer.setRenderTarget(restore)
          renderer.shadowMap.needsUpdate = shadow
        }
      }
      pane.visible = true
    },
    dispose() {
      space.scene.remove(pane)
      shape.dispose()
      pane.material.dispose()
      target.dispose()
    },
  }
}
