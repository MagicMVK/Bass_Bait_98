    // --- Jointed Low-Poly PS1 Angler & Fishing Rod Pivot ---
    const anglerGroup = new THREE.Group();
    anglerGroup.position.set(0, 1.19, 0.4);
    scene.add(anglerGroup);

    const lam = (color) => createPS1Lambert({ color });
    const skinM = lam(0xe8b088), shirtM = lam(0x2f62a8), vestM = lam(0x7a6a3c), pantsM = lam(0x3b4658), bootM = lam(0x2a1c14), capM = lam(0xc9301f), hairM = lam(0x3a2414);
    const UP = new THREE.Vector3(0, 1, 0);
    function part(geo, mat, x, y, z, sx = 1, sy = 1, sz = 1) {
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.scale.set(sx, sy, sz); anglerGroup.add(m); return m;
    }
    const ball = (r, mat, x, y, z, sx, sy, sz) => part(new THREE.SphereGeometry(r, 9, 7), mat, x, y, z, sx, sy, sz);
    const tube = (top, bot, mat) => part(new THREE.CylinderGeometry(top, bot, 1, 8), mat, 0, 0, 0);
    function span(m, a, b) {
      const d = b.clone().sub(a), len = d.length();
      m.position.copy(a).addScaledVector(d, 0.5); m.scale.y = len;
      m.quaternion.setFromUnitVectors(UP, d.normalize());
    }
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    [-1, 1].forEach((s) => {
      span(tube(0.1, 0.12, pantsM), V(s * 0.19, 0.1, s * 0.06), V(s * 0.14, 0.46, s * 0.03));
      span(tube(0.12, 0.14, pantsM), V(s * 0.14, 0.46, s * 0.03), V(s * 0.11, 0.84, 0));
      ball(0.12, bootM, s * 0.19, 0.1, s * 0.06 - 0.05, 1, 0.85, 1.6);
      ball(0.13, shirtM, s * 0.27, 1.38, 0);
      ball(0.045, skinM, s * 0.165, 1.68, 0, 0.6, 1, 1);
    });
    ball(0.2, pantsM, 0, 0.86, 0, 1.1, 0.7, 0.8);
    part(new THREE.CylinderGeometry(0.29, 0.2, 0.6, 10), shirtM, 0, 1.17, 0, 1, 1, 0.66);
    part(new THREE.CylinderGeometry(0.305, 0.235, 0.44, 10, 1, true, 0.45, Math.PI * 2 - 0.9), createPS1Lambert({ color: 0x8a7844, side: THREE.DoubleSide }), 0, 1.2, 0, 1, 1, 0.72).rotation.y = Math.PI;
    [-0.13, 0.13].forEach((x) => part(new THREE.BoxGeometry(0.13, 0.11, 0.05), vestM, x, 1.08, 0.19));
    part(new THREE.CylinderGeometry(0.215, 0.215, 0.07, 10), bootM, 0, 0.9, 0, 1, 1, 0.7);
    part(new THREE.CylinderGeometry(0.075, 0.085, 0.12, 8), skinM, 0, 1.51, 0);
    ball(0.175, skinM, 0, 1.69, 0, 0.95, 1.05, 0.98);
    ball(0.182, hairM, 0, 1.71, 0.03, 1, 0.98, 0.95);
    ball(0.04, skinM, 0, 1.66, -0.17);
    [-0.06, 0.06].forEach((x) => ball(0.022, bootM, x, 1.71, -0.163));
    part(new THREE.SphereGeometry(0.195, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), capM, 0, 1.76, 0);
    part(new THREE.CylinderGeometry(0.14, 0.14, 0.03, 10), capM, 0, 1.765, -0.19, 1, 1, 1.05);
    const arms = [-1, 1].map((s) => ({ s, up: tube(0.085, 0.1, shirtM), low: tube(0.052, 0.075, skinM), elbow: ball(0.082, shirtM, 0, 0, 0), hand: ball(0.07, skinM, 0, 0, 0) }));

    const rodPivot = new THREE.Group();
    rodPivot.position.set(0.32, 1.12, -0.18);
    anglerGroup.add(rodPivot);

    const rodHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.045, 0.45, 5),
      createPS1Lambert({ color: 0x3d2718 })
    );
    rodHandle.rotation.x = -Math.PI / 2.65;
    rodHandle.position.set(0, 0.08, -0.15);
    rodPivot.add(rodHandle);

    const rodShaftMat = createPS1Lambert({ color: 0xc29859 });
    const rodShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.012, 0.036, 2.75, 6, 14),
      rodShaftMat
    );
    rodShaft.rotation.x = -Math.PI / 2.65;
    rodShaft.position.set(0, 0.68, -1.15);
    rodShaft.geometry.attributes.position.setUsage(THREE.DynamicDrawUsage);
    rodPivot.add(rodShaft);

    const rodTipMarker = new THREE.Object3D();
    rodTipMarker.position.set(0, 1.32, -2.35);
    rodPivot.add(rodTipMarker);

    const reel = new THREE.Group();
    reel.add(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.1, 10), lam(0xc8ced8)), new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.16, 0.03), bootM));
    reel.children[0].rotation.z = Math.PI / 2;
    reel.children[1].position.x = 0.08;
    reel.position.set(0, 0.02, -0.27);
    rodPivot.add(reel);

    const gripM = lam(0xc99a62), trimM = createPS1Lambert({ color: 0xffd34a, emissive: 0x332200, emissiveIntensity: 1 });
    const onRod = (mesh, y, z) => { mesh.position.set(0, y, z).applyMatrix4(rodShaft.matrix); mesh.quaternion.copy(rodShaft.quaternion); return mesh; };
    rodShaft.updateMatrix();
    [[0.058, 0.3, -1.32, gripM], [0.07, 0.06, -1.5, trimM], [0.05, 0.04, -1.15, trimM], [0.048, 0.2, -0.92, gripM], [0.04, 0.03, -0.8, trimM]].forEach(([r, len, y, m]) => {
      const piece = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m); rodPivot.add(onRod(piece, y, 0));
    });
    const guides = [0.34, 0.52, 0.68, 0.82, 0.93, 1].map((k) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.05 - k * 0.03, 0.007, 5, 10), trimM);
      rodPivot.add(ring); return { ring, k };
    });

    const rodRest = rodShaft.geometry.attributes.position.array.slice();
    let rodBend = 0;
    function poseAngler(dt, t) {
      let want = 0;
      if (game.phase === 'FIGHT') {
        want = game.tension < 18 ? 0.03 : 0.14 + (game.tension / 100) * 0.88;
        if (game.tension >= 85) {
          want += Math.sin(t * 48) * 0.04 * ((game.tension - 85) / 15);
        }
      } else if (game.phase === 'BITE') {
        want = 0.30;
      }
      rodBend += (want - rodBend) * Math.min(1, 9.5 * dt);
      const a = rodShaft.geometry.attributes.position;
      for (let i = 0; i < a.count; i++) {
        const k = (rodRest[i * 3 + 1] + 1.375) / 2.75;
        a.setZ(i, rodRest[i * 3 + 2] - rodBend * k * k * 0.9);
      }
      a.needsUpdate = true;
      rodShaft.updateMatrix();
      trimM.color.setHex([0x8a5a22, 0xe8eef8, 0xff7a1a, 0xffd34a, 0x40ffe0, 0xff40a0][game.equippedRod]);
      guides.forEach(({ ring, k }) => {
        onRod(ring, -1.375 + 2.75 * k * rodShaft.scale.y, -rodBend * k * k * 0.9 - (0.06 - k * 0.035));
        ring.rotateX(Math.PI / 2);
      });
      rodTipMarker.position.set(0, 1.375, -rodBend * 0.9).applyMatrix4(rodShaft.matrix);
      if (game.phase === 'FIGHT' && game.isHoldingAction) reel.children[1].rotation.x = t * 16;
      reel.children[1].position.y = game.isHoldingAction && game.phase === 'FIGHT' ? Math.sin(t * 16) * 0.04 : 0;
      rodPivot.updateMatrix();
      arms.forEach(({ s, up, low, elbow, hand }) => {
        const sh = V(s * 0.29, 1.38, 0);
        const grip = V(0, s > 0 ? 0.06 : 0.0, s > 0 ? -0.1 : 0.06).applyMatrix4(rodPivot.matrix);
        const el = sh.clone().lerp(grip, 0.5).add(V(s * 0.13, -0.17, 0.06));
        span(up, sh, el); span(low, el, grip);
        elbow.position.copy(el); hand.position.copy(grip);
      });
    }
