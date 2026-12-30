    // =========================================================================
    // 3. FIREFOX/CHROMIUM/MOBILE-SAFE PS1 LAMBERT MATERIAL WITH GTE JITTER
    // =========================================================================
    function createPS1Lambert(options = {}) {
      const mat = new THREE.MeshLambertMaterial({
        map: options.map || null,
        color: options.color !== undefined ? options.color : 0xffffff,
        emissive: options.emissive !== undefined ? options.emissive : 0x000000,
        emissiveIntensity: options.emissiveIntensity !== undefined ? options.emissiveIntensity : 0.0,
        transparent: options.transparent || false,
        opacity: options.opacity !== undefined ? options.opacity : 1.0,
        alphaTest: options.alphaTest !== undefined ? options.alphaTest : 0.0,
        depthWrite: options.depthWrite !== undefined ? options.depthWrite : true,
        vertexColors: options.vertexColors || false,
        side: options.side || THREE.FrontSide
      });

      mat.customProgramCacheKey = () => 'ps1_lambert_v2';

      mat.onBeforeCompile = (shader) => {
        shader.uniforms.uJitterEnabled = gteUniforms.uJitterEnabled;
        shader.uniforms.uGridRes = gteUniforms.uGridRes;
        shader.uniforms.uTime = gteUniforms.uTime;
        shader.uniforms.uUnder = gteUniforms.uUnder;
        shader.vertexShader =
          'uniform float uJitterEnabled;\nuniform vec2 uGridRes;\nuniform float uTime;\nuniform float uUnder;\nvarying vec3 vWater;\n' +
          shader.vertexShader;
        shader.fragmentShader =
          'uniform float uTime;\nvarying vec3 vWater;\n' +
          shader.fragmentShader.replace('#include <fog_fragment>', `
          if (vWater.y < -0.3) {
            vec2 q = vWater.xz * 1.6;
            q += vec2(sin(q.y * 0.9 + uTime * 1.3), cos(q.x * 0.8 - uTime * 1.1));
            float c = pow(1.0 - abs(sin(q.x) * sin(q.y)), 6.0);
            float deep = clamp(-vWater.y / 11.0, 0.0, 1.0);
            gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * vec3(0.55, 0.9, 1.05), deep);
            gl_FragColor.rgb += vec3(0.25, 0.42, 0.36) * c * (1.0 - deep * 0.85);
          }
          #include <fog_fragment>`);
        shader.vertexShader = shader.vertexShader.replace(
          '#include <project_vertex>',
          `
          #include <project_vertex>
          vWater = (modelMatrix * vec4(transformed, 1.0)).xyz;
          gl_Position.x += sin(gl_Position.y * 1.4 + uTime * 2.2) * 0.07 * uUnder;
          if (uJitterEnabled > 0.5 && gl_Position.w > 0.001) {
            vec2 ndc = gl_Position.xy / gl_Position.w;
            ndc = floor(ndc * uGridRes + 0.5) / uGridRes;
            gl_Position.xy = ndc * gl_Position.w;
          }
          `
        );
      };
      return mat;
    }
