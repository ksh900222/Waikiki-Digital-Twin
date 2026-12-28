import * as T from '../three.module.min.js'

// A pane is [horizontal offset, vertical offset, setback, width, height]
// relative to the centre of the opening. Use the street geometry for both
// sides: an open doorway must never become a mirror when seen from inside.
export function panes(glass, w, h) {
  if (!Array.isArray(glass)) return glass ? [[0, 0, glass, w, h]] : []
  if (glass.length > 24 || glass.some((p) => p[2] !== glass[0][2]))
    throw new RangeError('Expected up to 24 coplanar panes')
  return glass
}

// The street view looks down +Z, so its horizontal coordinate increases
// toward the visitor's left in room coordinates. Reflect the eye through
// the actual glass plane and reverse that axis for the interior capture.
export function reflectedView(projection, cam, room, eye, left, right, bottom, top) {
  const offset = room.panels[0][2]
  const near = offset - eye.z
  const scale = near / -eye.z
  const mid = room.spec.entry + (room.w - left - right) / 2
  projection(
    cam,
    (eye.x - mid) * scale,
    (eye.y - bottom) * scale,
    near,
    (right - left) * scale,
    (top - bottom) * scale,
    // The side camera looks across the sales floor, along its width.
    (room.returnOrigin ? Math.max(room.spec.width ?? 0, room.spec.depth) : room.spec.depth) + 2,
  )
  cam.position.set(eye.x, eye.y, offset + near)
  cam.rotation.y = 0
  if (room.returnOrigin) {
    const { x, z, direction = 1, angle = (direction * Math.PI) / 2 } = room.returnOrigin
    const c = Math.cos(angle),
      s = Math.sin(angle)
    cam.rotation.y = angle
    cam.position.set(x + c * eye.x + s * cam.position.z, eye.y, z - s * eye.x + c * cam.position.z)
  }
  cam.updateMatrixWorld()
}

export function glazing(street, phone, projection) {
  street.depthTexture = new T.DepthTexture(street.width, street.height)
  const target = new T.WebGLRenderTarget(phone ? 384 : 768, phone ? 256 : 512, {
    colorSpace: T.SRGBColorSpace,
  })
  const lens = new T.PerspectiveCamera()
  const panelBounds = Array.from({ length: 24 }, () => new T.Vector4())
  const uniforms = {
    street: { value: street.texture },
    interior: { value: target.texture },
    streetDepth: { value: street.depthTexture },
    frameDepth: { value: 0 },
    crop: { value: new T.Vector4() },
    panels: { value: panelBounds },
    count: { value: 0 },
  }
  const material = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
   varying vec2 coord;
   varying vec3 toEye;
   void main(){
    coord=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    // Keep Fresnel incidence in pane coordinates on both street faces.
    vec3 ray=cameraPosition-p.xyz;
    toEye=vec3(dot(ray,normalize(modelMatrix[0].xyz)),dot(ray,normalize(modelMatrix[1].xyz)),dot(ray,modelMatrix[2].xyz));
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
    fragmentShader: `
   uniform sampler2D street,interior;
   uniform highp sampler2D streetDepth;
   uniform float frameDepth;
   uniform vec4 panels[24],crop;
   uniform int count;
   varying vec2 coord;
   varying vec3 toEye;
   void main(){
    vec2 uv=coord*crop.xy+crop.zw;
    vec3 result=texture2D(street,uv).rgb;
    if(texture2D(streetDepth,uv).r>frameDepth)for(int i=0;i<24;i++){
     if(i>=count)break;
     vec4 pane=panels[i];
     if(all(greaterThanEqual(coord,pane.xy))&&all(lessThanEqual(coord,pane.zw))){
      float cosine=clamp(abs(normalize(toEye).z),0.,1.);
      float f=.042+.958*pow(1.-cosine,5.);
      float reflected=2.*f/(1.+f);
      vec3 image=texture2D(interior,vec2(1.-uv.x,uv.y)).rgb;
      result=mix(result*vec3(.946,.987,.981),image,reflected);
      break;
     }
    }
    gl_FragColor=vec4(result,1.);
    #include <colorspace_fragment>
   }`,
  })
  const outside = new T.Mesh(new T.PlaneGeometry(), material)
  outside.rotation.y = Math.PI
  const lastEye = new T.Vector3(),
    lastCrop = new T.Vector4(),
    lastSun = new T.Vector3()
  let source = null,
    lastDay = 0
  function capture(renderer, room, space, eye, left, right, bottom, top, enabled, sun, day) {
    const { w, h, panels } = room
    const dx = right - left,
      dy = top - bottom
    const crop = uniforms.crop.value.set(w / dx, h / dy, -left / dx, -bottom / dy)
    let n = 0
    if (enabled)
      for (const [x, y, offset, pw, ph] of panels) {
        // Project the pane back onto the portal. Glass and door trim can
        // stand several centimetres proud of the room opening.
        const k = -eye.z / (offset - eye.z)
        const u = w * 0.5 + (room.spec.entry - eye.x) * (1 - k) - x * k
        const v = eye.y * (1 - k) + (h * 0.5 + y) * k
        const width = pw * k,
          height = ph * k
        if (
          u + width * 0.5 <= left ||
          u - width * 0.5 >= right ||
          v + height * 0.5 <= bottom ||
          v - height * 0.5 >= top
        )
          continue
        panelBounds[n++].set(
          (u - width * 0.5) / w,
          (v - height * 0.5) / h,
          (u + width * 0.5) / w,
          (v + height * 0.5) / h,
        )
      }
    uniforms.count.value = n
    if (!n) return
    // Depth is measured from the off-axis camera, with the threshold as
    // its near clip. Exclude opaque trim immediately against the pane.
    const trim = panels[0][2] + 0.047
    uniforms.frameDepth.value = (trim / (trim - eye.z)) * (1 - eye.z / 16501)
    // The furniture is static. A parked visitor needs fresh street traffic
    // but not a second identical furniture pass each frame.
    if (
      source === space &&
      lastEye.equals(eye) &&
      lastCrop.equals(crop) &&
      lastSun.distanceToSquared(sun) < 0.000001 &&
      Math.abs(lastDay - day) < 0.002
    )
      return
    reflectedView(projection, lens, room, eye, left, right, bottom, top)
    const saved = renderer.getRenderTarget(),
      shadow = renderer.shadowMap.needsUpdate
    outside.visible = false
    try {
      renderer.setRenderTarget(target)
      renderer.render(space.scene, lens)
      source = space
      lastEye.copy(eye)
      lastCrop.copy(crop)
      lastSun.copy(sun)
      lastDay = day
    } finally {
      outside.visible = true
      renderer.setRenderTarget(saved)
      renderer.shadowMap.needsUpdate = shadow
    }
  }
  return { outside, capture }
}
