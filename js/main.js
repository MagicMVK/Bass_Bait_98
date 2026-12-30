    function animate() {
      requestAnimationFrame(animate);
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.getElapsedTime();

      updateWorld(dt, t);
      updateAim(dt, t);
      updatePhase(dt, t);
      updateDepthGauge(dt, t);
      updateLine(dt, t);
      updateResidentFish(dt, t);
      updateCameraAndRender(dt, t);
    }

    window.onload = () => {
      loadGame();
      updateEnvUI();
      applyEnvironmentImmediate();
      applyRodVisuals();
      resetToAim();
      animate();
    };
