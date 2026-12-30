import { useEffect, useRef, useState } from 'react'

const WARM = [1, 0.6, 0.25]
// Left window, right window, door, and the colour of the light.
const STATES = {
  here: [[1, 1, 0], WARM],
  thinking: [[1, 0.07, 0], WARM],
  'needs-you': [[1, 1, 0.9], WARM],
  found: [[1, 1, 0], [1, 0.17, 0.08]],
  done: [[1, 1, 0], [0.8, 0.92, 1]],
}
const LAYERS = ['sky', 'left', 'right', 'door']

const VERTEX = `#version 300 es
out vec2 v;
void main() {
  vec2 q = vec2(gl_VertexID == 1 ? 3 : -1, gl_VertexID == 2 ? 3 : -1);
  v = q * .5 + .5;
  v.y = 1. - v.y;
  gl_Position = vec4(q, 0, 1);
}`

// Each light was rendered on its own, so they can be mixed live like real lamps.
const FRAGMENT = `#version 300 es
precision highp float;
in vec2 v;
out vec4 o;
uniform sampler2D sky, left, right, door;
uniform vec3 level, tint;
vec3 at(sampler2D s, float b) { vec3 x = textureLod(s, v, b).rgb; return x * x; }
vec3 glow(sampler2D s) {
  vec3 r = vec3(0);
  for (int i = 3; i < 8; i++) r += at(s, float(i));
  return at(s, 0.) * 3. + r * .075;
}
void main() {
  vec3 x = at(sky, 0.) * .51 + (glow(left) * level.x + glow(right) * level.y + glow(door) * level.z) * tint;
  x *= 1.55;
  x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14);
  o = vec4(pow(clamp(x, 0., 1.), vec3(1. / 2.2)), 1);
}`

function build(gl) {
  const program = gl.createProgram()
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type)
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export default function LightBuilding({ state, label }) {
  const canvasRef = useRef(null)
  const stateRef = useRef({ name: state, since: 0 })
  const [ready, setReady] = useState(false)

  useEffect(() => {
    stateRef.current = { name: state, since: performance.now() }
  }, [state])

  useEffect(() => {
    const canvas = canvasRef.current
    const gl = canvas.getContext('webgl2')
    const program = gl && build(gl)
    if (!program) return undefined

    let stopped = false
    let frame = 0
    let last = 0
    let visible = true
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    const level = [1, 1, 0]
    const tint = [...WARM]
    gl.useProgram(program)
    const levelAt = gl.getUniformLocation(program, 'level')
    const tintAt = gl.getUniformLocation(program, 'tint')

    function draw(now) {
      frame = requestAnimationFrame(draw)
      if (!visible) return
      const step = Math.min((now - last) / 1000, 0.1)
      last = now
      const { name, since } = stateRef.current
      const [lights, colour] = STATES[name]
      const seconds = (now - since) / 1000
      let target = [...lights]
      if (!calm.matches) {
        if (name === 'thinking') {
          const wave = 0.5 + 0.5 * Math.sin(seconds * 2.6 + 1.57)
          target = [0.07 + 0.93 * wave, 1 - 0.93 * wave, 0]
        }
        if (name === 'here' && seconds % 5.5 > 4 && seconds % 5.5 < 4.13) target = [0.05, 0.05, 0]
        if (name === 'needs-you') target[2] = 0.75 + 0.2 * Math.sin(seconds * 1.8)
      }
      const ease = 1 - Math.exp(-step * (name === 'here' ? 14 : 5))
      const tintEase = 1 - Math.exp(-step * 4)
      for (let i = 0; i < 3; i += 1) {
        level[i] += (target[i] - level[i]) * ease
        tint[i] += (colour[i] - tint[i]) * tintEase
      }
      gl.uniform3fv(levelAt, level)
      gl.uniform3fv(tintAt, tint)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
    })
    observer.observe(canvas)

    Promise.all(
      LAYERS.map(async (name) => {
        const image = new Image()
        image.src = `/astrid/light-${name}.jpg`
        await image.decode()
        return image
      }),
    )
      .then((images) => {
        if (stopped) return
        images.forEach((image, i) => {
          gl.activeTexture(gl.TEXTURE0 + i)
          gl.bindTexture(gl.TEXTURE_2D, gl.createTexture())
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image)
          gl.generateMipmap(gl.TEXTURE_2D)
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR)
          gl.uniform1i(gl.getUniformLocation(program, LAYERS[i]), i)
        })
        setReady(true)
        frame = requestAnimationFrame(draw)
      })
      .catch(() => {
        // The still image underneath stays visible.
      })

    return () => {
      stopped = true
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  return (
    <div className="light-building" role="img" aria-label={label}>
      <img src="/astrid/still.jpg" alt="" />
      <canvas ref={canvasRef} width="960" height="960" style={{ opacity: ready ? 1 : 0 }} />
    </div>
  )
}
