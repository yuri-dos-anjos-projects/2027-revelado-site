// WebGL 2 direto, sem biblioteca. 1 unidade = 1 px de CSS no plano z=0: o que o CSS mede vale aqui.
export function criaGL(tela) {
  const g = tela.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance" });
  if (!g) return null;
  g.disable(g.DEPTH_TEST); g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); // cor já multiplicada pelo alfa: a ordem é de pintor
  const cor = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };
  const Tela = { w: 1, h: 1, d: 1 };
  function programa(vs, fs) {
    const p = g.createProgram();
    for (const [t, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) {
      const o = g.createShader(t); g.shaderSource(o, "#version 300 es\nprecision highp float;\n" + s); g.compileShader(o);
      if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(o) + s.slice(0, 200)); g.attachShader(p, o);
    }
    g.bindAttribLocation(p, 0, "aP"); g.linkProgram(p); if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error(g.getProgramInfoLog(p));
    const u = {}, n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS); let tx = 0;
    for (let i = 0; i < n; i++) { const a = g.getActiveUniform(p, i), nome = a.name.replace("[0]", ""); u[nome] = { l: g.getUniformLocation(p, a.name), t: a.type, s: a.type === g.SAMPLER_2D ? tx++ : 0 }; }
    return (v) => {
      g.useProgram(p); if (u.uTela) g.uniform3f(u.uTela.l, Tela.w, Tela.h, Tela.d);
      for (const k in v) { const x = u[k]; if (!x) continue; const y = v[k];
        if (x.t === g.SAMPLER_2D) { g.activeTexture(g.TEXTURE0 + x.s); g.bindTexture(g.TEXTURE_2D, y); }
        else if (x.t === g.FLOAT) g.uniform1f(x.l, y); else if (x.t === g.FLOAT_VEC2) g.uniform2fv(x.l, y); else if (x.t === g.FLOAT_VEC3) g.uniform3fv(x.l, y); else if (x.t === g.FLOAT_VEC4) g.uniform4fv(x.l, y); else if (x.t === g.FLOAT_MAT3) g.uniformMatrix3fv(x.l, false, y);
        if (x.t === g.SAMPLER_2D) g.uniform1i(x.l, x.s);
      }
    };
  }
  // folha quadriculada de -.5 a +.5: curva sem quina
  function malha(nx, ny) {
    const v = [], ix = []; for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) v.push(x / nx - 0.5, y / ny - 0.5);
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) { const a = y * (nx + 1) + x, b = a + 1, c = a + nx + 1, d = c + 1; ix.push(a, b, d, a, d, c); }
    const vao = g.createVertexArray(); g.bindVertexArray(vao);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), g.STATIC_DRAW); g.bindVertexArray(null);
    return () => { g.bindVertexArray(vao); g.drawElements(g.TRIANGLES, ix.length, g.UNSIGNED_SHORT, 0); };
  }
  const an = g.getExtension("EXT_texture_filter_anisotropic"), max = an ? Math.min(8, g.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)) : 1;
  function textura(img) {
    const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t); g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, true); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img); g.generateMipmap(g.TEXTURE_2D);
    g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    if (an) g.texParameterf(g.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, max); return t;
  }
  return { g, cor, Tela, programa, malha, textura };
}
// giro Rz·Ry·Rx, em colunas
export function giro(x, y, z) {
  const a = Math.cos(x), b = Math.sin(x), c = Math.cos(y), d = Math.sin(y), e = Math.cos(z), f = Math.sin(z);
  return [c * e, c * f, -d, b * d * e - a * f, b * d * f + a * e, b * c, a * d * e + b * f, a * d * f - b * e, a * c];
}
export const aplica = (m, x, y, z) => [m[0] * x + m[3] * y + m[6] * z, m[1] * x + m[4] * y + m[7] * z, m[2] * x + m[5] * y + m[8] * z];
