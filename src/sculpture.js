import {
  WebGLRenderer,
  Scene,
  OrthographicCamera,
  Mesh,
  ShaderMaterial,
  TubeGeometry,
  Curve,
  Vector3,
} from "three";
class Knot extends Curve {
  getPoint(t) {
    const a = t * Math.PI * 2;
    return new Vector3(
      Math.sin(a) + 2 * Math.sin(2 * a),
      Math.cos(a) - 2 * Math.cos(2 * a),
      -1.14 * Math.sin(3 * a),
    );
  }
}
export function mount(canvas, dev) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  const scene = new Scene(),
    camera = new OrthographicCamera(-3.85, 3.85, 3.85, -3.85, 0.1, 30);
  camera.position.z = 12;
  const geometry = new TubeGeometry(new Knot(), 640, 0.78, 96, true);
  const material = new ShaderMaterial({
    uniforms: { mode: { value: dev ? 1 : 0 } },
    vertexShader: `varying vec3 n;varying vec3 p;varying vec2 v;
 void main(){v=uv;n=normalMatrix*normal;p=(modelViewMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*vec4(p,1.);}`,
    fragmentShader: `varying vec3 n;varying vec3 p;varying vec2 v;uniform float mode;
 void main(){
 vec3 N=normalize(n);
 float a=v.x*6.283185*300.;
 float fade=1.-smoothstep(1.,4.,fwidth(a));
 vec3 t=normalize(dFdy(p)*dFdx(v.y)-dFdx(p)*dFdy(v.y));
 vec3 R=reflect(vec3(0.,0.,-1.),normalize(N+t*.16*sin(a)*fade));
 float x=R.y*.64-R.x*.42+R.z*.23+.17*sin(R.x*5.+p.y);
 vec3 c=mix(vec3(.065,.038,.19),vec3(.46,.24,1.),smoothstep(-.55,.62,x));
 c+=vec3(.32,.48,.9)*exp(-pow(abs(x+.41)*7.,2.));
 c+=vec3(.82,.78,.81)*exp(-pow(abs(x-.53)*5.,2.));
 c+=vec3(.59,.19,.38)*exp(-pow(abs(R.x+.88)*6.,2.));
 c+=vec3(.42,.47,.64)*pow(1.-abs(N.z),3.);
 c*=.72+.28*smoothstep(-13.,-11.,p.z);
 c*=1.-.28*fade*(.5+.5*cos(a));
 c=mix(c,c.bgr*vec3(.56,1.65,1.5)+vec3(0.,.17,.33),mode*.72);
 gl_FragColor=vec4(c,1.);}`,
  });
  const mesh = new Mesh(geometry, material);
  scene.add(mesh);
  mesh.rotation.z = 0.55;
  mesh.position.y = 0.14;
  let frame,
    drag,
    visible = false,
    paused = false,
    angle = 0,
    tilt = 0,
    last = 0;
  function draw() {
    mesh.rotation.y = angle;
    mesh.rotation.x = tilt + 0.16 * Math.sin(angle * 2);
    renderer.render(scene, camera);
  }
  function loop(now) {
    if (now - last > 32) {
      angle += Math.min(now - last, 50) * 0.00016;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !paused && !drag) frame = requestAnimationFrame(loop);
    else draw();
  }
  const observer = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  const resize = new ResizeObserver(() => {
    const size = Math.min(1250, canvas.clientWidth * devicePixelRatio);
    renderer.setSize(size, size, false);
    draw();
  });
  resize.observe(canvas);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = e;
    sync();
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      angle += (e.clientX - drag.clientX) * 0.01;
      tilt += (e.clientY - drag.clientY) * 0.01;
      drag = e;
      draw();
    }
  };
  canvas.onlostpointercapture = () => {
    drag = null;
    sync();
  };
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      angle += e.key === "ArrowRight" ? 0.2 : -0.2;
      draw();
    }
  };
  return {
    pause(value) {
      paused = value;
      sync();
    },
    dispose() {
      observer.disconnect();
      resize.disconnect();
      cancelAnimationFrame(frame);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    },
  };
}
