    function updateFight(dt, t) {
        const sp = game.activeSpecies;
        const rod = getCurrentRod();
        const hk = getCurrentHook();

        const targetLean = keys.left ? -1 : (keys.right ? 1 : 0);
        game.rodLean += (targetLean - game.rodLean) * 8.0 * dt;
        rodPivot.rotation.z = -game.rodLean * 0.45;
        const vigor = 0.55 + 0.45 * game.fishStamina / 100;
        const reeling = game.isHoldingAction;

        game.moveTimer -= dt;
        const bossTrait = sp.bossTrait || '';
        if (!game.fishJumping) {
          if (game.fishStamina <= 18) { game.fightMove = 'EXHAUSTED'; game.nextMove = null; game.suctionAnchored = false; }
          else if (game.moveTimer <= 0 && game.fightMove !== 'CRUISE') {
            game.fightMove = 'CRUISE';
            game.suctionAnchored = false;
            game.moveTimer = (sp.rare ? 0.65 : 0.9) + Math.random() * 1.1 + (1 - vigor);
          } else if (game.moveTimer <= 0 && !game.nextMove) {
            const roll = Math.random();
            const jumpC = sp.jumpChance || 0;
            if (roll < jumpC) {
              game.nextMove = 'BREACH_JUMP';
            } else {
              const rem = (roll - jumpC) / Math.max(0.01, 1 - jumpC);
              const fb = getSpeciesBehavior(sp).fightBias || [0.48, 0.30, 0.22];
              game.nextMove = rem < fb[0] ? 'POWER_RUN' : rem < (fb[0] + fb[1]) ? 'DEEP_DIVE' : 'HEAD_SHAKE';
            }
            game.nextDir = Math.random() < 0.5 ? -1 : 1;
            game.moveTimer = sp.rare ? 0.48 : 0.55;
            AudioEngine.biteAlert();
          } else if (game.moveTimer <= 0) {
            game.fightMove = game.nextMove; game.nextMove = null;
            game.fishRunDir = game.nextDir;
            const heavyDur = (bossTrait === 'LEVIATHAN' || bossTrait === 'SLEEPER_GIANT') ? 0.8 : 0;
            game.moveTimer = (sp.rare ? 1.55 : 1.2) + heavyDur + Math.random() * 1.4;
            if (bossTrait === 'SUCTION_ANCHOR' && game.fightMove === 'DEEP_DIVE') {
              game.suctionAnchored = true;
              game.moveTimer = 3.6 + Math.random() * 1.1;
              showCallout('SUCTION ANCHOR!', 'PRY OFF ROCKS WITH [W]!', 1200);
            } else if (game.fightMove === 'BREACH_JUMP') {
              game.fishJumping = true; game.jumpTimer = 0; game.splashPulse = 1;
              spawnSplashBurst(game.fishPos, 11); AudioEngine.splash();
            }
          }
        }
        const move = game.fightMove;
        const isSuction = Boolean(bossTrait === 'SUCTION_ANCHOR' && game.suctionAnchored);
        game.fishThrashing = move !== 'CRUISE' && move !== 'EXHAUSTED';
        const needsSide = move === 'POWER_RUN' || move === 'HEAD_SHAKE';
        const side = needsSide ? -game.fishRunDir : 0;
        const isCounterPulling = side !== 0 && targetLean === side;
        const wrongWay = side !== 0 && targetLean === -side;

        const rodDrag = rod.dragPower || 0.85;
        const ln = getCurrentLine();
        const rodOverload = game.weight / (rod.maxKg || 5);
        const lineOverload = game.weight / (ln.maxKg || 4.5);
        const overload = Math.max(rodOverload, lineOverload);
        const lineIsWeakest = lineOverload >= rodOverload;
        const over = Math.max(0, overload - 1.0);
        const effFishPower = game.power * (game.ancientMonster ? 1.30 : game.monster ? 1.15 : 1.0) * (sp.rare ? 1.25 : 1.0);
        const overpowerRatio = rodDrag / Math.max(0.4, effFishPower);
        const overpower = overload > 1.0 ? 0 : Math.max(0, overpowerRatio - 1.20);
        const isOverpowering = overload <= 1.0 && overpower >= 0.85;

        elRodDirPrompt.classList.toggle('active', needsSide);
        if (needsSide) {
          const col = isCounterPulling ? '#5eff82' : wrongWay ? '#ff5a4a' : '#63f5ff';
          elRodDirPrompt.textContent = (side < 0 ? '<< PULL LEFT' : 'PULL RIGHT >>') + (isCounterPulling ? ' - GOOD' : '');
          elRodDirPrompt.style.color = elRodDirPrompt.style.borderColor = col;
        }

        const pull = { CRUISE: 26, POWER_RUN: 68, DEEP_DIVE: 62, HEAD_SHAKE: 52 + Math.sin(t * 13) * (14 / hk.holdBonus), BREACH_JUMP: 38, EXHAUSTED: 14 }[move];
        const bossPullMult = bossTrait === 'LEVIATHAN' ? 1.22 : (bossTrait === 'SLEEPER_GIANT' ? 1.12 : 1.0);
        const isFraying = Boolean(bossTrait === 'FRAY_BRUISER' && move === 'HEAD_SHAKE' && (ln.maxKg || 4.5) < 90);
        const bossExtraLoad = (isSuction && reeling ? 22 : 0) + (isFraying ? 18 : 0);
        const lightHookSpike = (game.lightHookPenalty && (move === 'POWER_RUN' || move === 'HEAD_SHAKE')) ? 1.35 : 1.0;
        const overloadMult = over > 0 ? (1 + over * 1.15) : 1.0;
        const fishPullDamp = overpower > 0 ? Math.max(0.35, 1 - overpower * 0.34) : 1.0;
        const rawLoad = pull * game.power * bossPullMult * vigor * lightHookSpike * fishPullDamp * overloadMult + bossExtraLoad + (reeling ? 34 : 0);
        const load = Math.max(
          reeling ? 28 : 0,
          rawLoad * (isCounterPulling ? 0.74 : wrongWay ? 1.24 : 1) * (0.34 + 0.66 * rod.tensionDamp)
        );
        game.tension += (load - game.tension) * Math.min(1, (load > game.tension ? 3.2 : 4.6) * dt);
        const sweet = game.tension >= 42 && game.tension <= 84;

        const runMult = sp.rare ? 1.45 : (game.monster ? 1.25 : 1.0);
        let gain = isSuction
          ? (reeling ? 0.05 : -0.15)
          : (reeling
            ? { CRUISE: 1.85, POWER_RUN: -1.65 * runMult, DEEP_DIVE: -0.60 * runMult, HEAD_SHAKE: 0.22, BREACH_JUMP: 0, EXHAUSTED: 3.60 }[move]
            : { CRUISE: -0.18, POWER_RUN: -2.65 * runMult, DEEP_DIVE: -1.55 * runMult, HEAD_SHAKE: -0.35, BREACH_JUMP: 0, EXHAUSTED: 0 }[move]);

        let overrodeMove = false;
        if (!isSuction && reeling && isOverpowering && (move === 'POWER_RUN' || move === 'DEEP_DIVE' || move === 'HEAD_SHAKE')) {
          gain = (move === 'HEAD_SHAKE' ? 1.35 : 1.15) * (0.85 + Math.min(0.75, overpower * 0.32));
          overrodeMove = true;
        }

        if (gain > 0) {
          const tiredBoost = (move === 'CRUISE' || move === 'HEAD_SHAKE')
            ? (1 + 0.55 * Math.pow(1 - game.fishStamina / 100, 1.35))
            : 1.0;
          const overpowerSpeedMult = overrodeMove ? 1.0 : (1 + Math.min(1.15, overpower * 0.45));
          const overloadDragPen = over > 0 ? 1 / (1 + over * 1.5) : 1.0;
          const rareResist = (move === 'EXHAUSTED')
            ? 1.0
            : ((sp.rare || game.monster) ? Math.max(0.30, 1 - (game.fishStamina / 145)) : 1.0);
          gain *= rod.reelMult * (sweet ? 1.22 : 1) * rareResist * tiredBoost * overpowerSpeedMult * overloadDragPen;
        } else {
          if (over > 0) {
            gain *= (1 + over * 0.85);
          } else if (reeling && overpower > 0) {
            gain *= Math.max(0.50, 1 - overpower * 0.45);
          }
          gain *= vigor;
        }
        game.fishDistance = Math.max(0, game.fishDistance - gain * dt);

        const hookDrainMult = game.lightHookPenalty ? 0.70 : 1.0;
        const overloadTirePen = over > 0 ? 1 / (1 + over * 1.2) : 1.0;
        const overpowerTireBoost = 1 + Math.min(1.2, overpower * 0.50);
        const tire = game.tension < 28
          ? -4.5
          : ((game.tension / 100) * (isCounterPulling ? 16.5 : 8.2) * rod.staminaMult * hookDrainMult * overpowerTireBoost * overloadTirePen) / (game.power * game.power * (game.staminaScale || 1.0));
        game.fishStamina = Math.max(0, Math.min(100, game.fishStamina - tire * dt));

        // Forgiving jump & slack tolerance scaled by rod adequacy & hook holdBonus
        const rodAdequacy = (rod.staminaMult / (game.power * game.power)) * hk.holdBonus;
        const jumpGrace = Math.max(0.55, Math.min(1.85, 0.75 + rodAdequacy * 0.65));
        const slackLimit = 2.0 * hk.holdBonus * (game.lightHookPenalty ? 0.85 : 1.0);

        const strainGainMult = ((bossTrait === 'LEVIATHAN' || bossTrait === 'SLEEPER_GIANT') && over > 0) ? 1.5 : 1.0;
        game.strain = game.tension >= 93 ? game.strain + dt * strainGainMult : Math.max(0, game.strain - dt);
        if (isFraying) {
          game.strain += dt * (GEAR[2].owned ? 0.35 : 0.70);
        }
        game.slack = game.tension < 17 ? game.slack + dt : Math.max(0, game.slack - dt * 2);
        game.jumpStrain = (game.fishJumping && reeling) ? game.jumpStrain + dt : Math.max(0, game.jumpStrain - dt * 1.5);
        if (game.strain > 0) game.screenShake = 0.05;

        if (reeling) {
          game.reelClickCooldown -= dt;
          if (game.reelClickCooldown <= 0) { AudioEngine.reelClick(); game.reelClickCooldown = game.tension > 82 ? 0.055 : 0.11; }
        }

        const [text, bg] = isSuction ? ['ROCK ANCHOR! PRY [W]!', '#cc7a00']
          : isFraying ? ['FANGS FRAYING LINE!', '#b81238']
          : (bossTrait === 'LEVIATHAN' && move === 'POWER_RUN') ? ['LEVIATHAN DRAG!!', '#8a0e0e']
          : game.strain > 0 ? ['LINE STRAINING!', '#c01818']
          : game.slack > 0.35 ? ['SLACK LINE! REEL!', '#c01818']
          : overload > 1.35 ? (lineIsWeakest ? ['LINE OVERLOADED!', '#b01818'] : ['ROD OVERLOADED!', '#b01818'])
          : (isOverpowering && move !== 'BREACH_JUMP' && move !== 'EXHAUSTED') ? ['OVERPOWERING! REEL!', '#1c7a42']
          : game.nextMove ? ['! GET READY !', '#8a6a10']
          : { CRUISE: ['REEL NOW', '#1c5a30'], POWER_RUN: ['RUNNING! LET GO', '#b03012'], DEEP_DIVE: ['DIVING! LIFT [W]', '#1a3e8a'],
              HEAD_SHAKE: ['HEAD SHAKE!', '#a81834'], BREACH_JUMP: ['JUMP! EASE OFF!', '#cc7012'], EXHAUSTED: ['TIRED! REEL IT IN', '#188038'] }[move];
        elFightMoveBadge.classList.add('active');
        elFightMoveBadge.textContent = text;
        elFightMoveBadge.style.background = bg;

        const baseAngle = Math.atan2(game.lurePos.x, -game.lurePos.z);
        const lateralBase =
          game.fightMove === 'POWER_RUN' ? 0.3 :
          game.fightMove === 'HEAD_SHAKE' ? 0.06 :
          game.fightMove === 'EXHAUSTED' ? 0.08 : 0.18;
        const lateralSpeed = lateralBase * ((bossTrait === 'LEVIATHAN' || bossTrait === 'SLEEPER_GIANT') ? 0.55 : (isSuction ? 0.15 : 1.0));
        const nextAngle = Math.max(-2.05, Math.min(2.05, baseAngle + game.fishRunDir * lateralSpeed * dt));

        const targetX = Math.sin(nextAngle) * game.fishDistance;
        const targetZ = -Math.cos(nextAngle) * game.fishDistance;

        const localBedY = getLakebedY(targetX, targetZ);
        const halfH = getFishHalfHeight(sp, fighterFishGroup.scale.x);
        const ceilingY = -(halfH * 1.35 + 0.1);
        game.liftPull = Math.max(0, (game.liftPull || 0) - 2.6 * dt);
        const desiredY =
          game.fightMove === 'DEEP_DIVE'
            ? (localBedY + (sp.bottomOffset || 0.75))
            : (sp.prefDepth === 'BOTTOM' ? (localBedY + (sp.bottomOffset || 0.75)) : sp.prefDepth);

        let targetY = Math.min(ceilingY, Math.max(localBedY + halfH + 0.12, desiredY + game.liftPull));

        if (game.fishJumping) {
          game.jumpTimer += dt;
          const ju = Math.min(1.0, game.jumpTimer / game.jumpDuration);
          targetY = -0.4 + Math.sin(ju * Math.PI) * 1.95;
          if (ju >= 1.0) {
            game.fishJumping = false;
            game.fightMove = 'CRUISE';
            game.moveTimer = 1.6;
            game.splashPulse = 1.0;
            spawnSplashBurst(game.fishPos, 10);
            AudioEngine.splash();
          }
        }

        const prevPos = game.fishPos.clone();
        game.fishPos.x += (targetX - game.fishPos.x) * 4.4 * dt;
        game.fishPos.y += (targetY - game.fishPos.y) * 4.0 * dt;
        if (!game.fishJumping) {
          game.fishPos.y = Math.min(ceilingY, game.fishPos.y);
        }
        game.fishPos.z += (targetZ - game.fishPos.z) * 4.4 * dt;
        clampAwayFromScenery(game.fishPos);

        const dx = game.fishPos.x - prevPos.x;
        const dy = game.fishPos.y - prevPos.y;
        const dz = game.fishPos.z - prevPos.z;
        const horizSpeed = Math.hypot(dx, dz);
        if (horizSpeed > 0.001) {
          const desiredYaw = Math.atan2(dx, dz);
          let diff = desiredYaw - game.fishHeading;
          while (diff > Math.PI) diff -= Math.PI * 2;
          while (diff < -Math.PI) diff += Math.PI * 2;
          game.fishHeading += diff * Math.min(1, 7.5 * dt);
        }

        const headShakeYaw = game.fightMove === 'HEAD_SHAKE' ? Math.sin(t * 24) * 0.34 : 0;
        const tiredRoll = game.fightMove === 'EXHAUSTED' ? 0.35 : 0;
        const safePitch = game.fishJumping
          ? Math.max(-0.5, Math.min(0.5, -Math.atan2(dy, Math.max(0.05, horizSpeed))))
          : Math.max(-0.22, Math.min(0.22, -dy * 1.8));

        fighterFishGroup.position.copy(game.fishPos);
        fighterFishGroup.rotation.set(safePitch, game.fishHeading + headShakeYaw, tiredRoll);

        const tailFreq = game.fishThrashing ? 17.5 : (game.fightMove === 'EXHAUSTED' ? 4.5 : 8.5);
        fighterFishGroup.userData.tailPivot.rotation.y = Math.sin(t * tailFreq) * (game.fishThrashing ? 0.58 : 0.28);

        game.bubbleCooldown -= dt;
        if (game.bubbleCooldown <= 0 && game.fishPos.y < -0.3) {
          spawnParticle(
            new THREE.Vector3(game.fishPos.x + (Math.random() - 0.5) * 0.3, game.fishPos.y, game.fishPos.z + (Math.random() - 0.5) * 0.3),
            new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.7 + Math.random() * 0.5, (Math.random() - 0.5) * 0.4),
            0.85,
            false
          );
          game.bubbleCooldown = game.fishThrashing ? 0.08 : 0.22;
        }

        game.lurePos.copy(game.fishPos);
        lureGroup.position.copy(game.lurePos);

        game.liftT -= dt;
        game.liftCd = Math.max(0, (game.liftCd || 0) - dt);
        game.liftFatigue = Math.max(0, (game.liftFatigue || 0) - 0.22 * dt);
        rodPivot.rotation.x = -0.35 - (game.tension / 100) * 0.42 + Math.max(0, game.liftT) * 2;
        if (elBtnLift) {
          const onCd = game.liftCd > 0;
          const fatigued = game.liftFatigue >= 0.75;
          const ideal = !onCd && !fatigued && (isSuction || move === 'DEEP_DIVE' || move === 'EXHAUSTED' || game.slack > 0.2 || game.tension < 25);
          elBtnLift.classList.toggle('lift-cd', onCd || fatigued);
          elBtnLift.classList.toggle('lift-ready', ideal);
          elBtnLift.textContent = onCd
            ? 'WAIT...'
            : (isSuction ? 'PRY ROCK! [W]' : (fatigued ? 'TIRED [W]' : (move === 'DEEP_DIVE' ? 'PRY UP! [W]' : (ideal ? 'LIFT! [W]' : 'LIFT [W]'))));
        }

        if (ps1State.fightCamPref === 'AUTO') {
          if (game.fishJumping) {
            game.fightCamSubmerged = false;
          } else {
            game.fightCamTimer -= dt;
            if (game.fightCamTimer <= 0) {
              game.fightCamSubmerged = !game.fightCamSubmerged;
              game.fightCamTimer = game.fightCamSubmerged ? 6.5 : 1.8;
            }
          }
        } else {
          game.fightCamSubmerged = (ps1State.fightCamPref === 'UNDERWATER');
        }

        const clampedTension = Math.min(100, Math.max(0, game.tension));
        elMeterFill.style.width = `${clampedTension}%`;
        elMeterPct.textContent = game.fishThrashing ? 'RUN!!' : `${Math.round(clampedTension)}%`;
        elStaminaFill.style.width = `${Math.round(game.fishStamina)}%`;

        elHudDist.textContent = `${game.fishDistance.toFixed(1)} m`;
        elFishIcon.style.left = `${Math.max(5, Math.min(95, (game.fishDistance / game.maxFishDistance) * 90))}%`;
        elFightRemM.textContent = `${Math.round(game.fishDistance)}m`;

        if (game.fishDistance >= ln.stockM) {
          snapLine('SPOOL EMPTIED!', `RAN OUT OF ${ln.short} — LINE BROKE!`, true);
        } else if (game.strain > (GEAR[2].owned ? 1.35 : 0.7)) {
          if (isFraying) {
            snapLine('LINE FRAYED!', `${sp.name} CHEWED THROUGH ${ln.short}!`, true, 15);
          } else if (lineIsWeakest && lineOverload > 1.0) {
            snapLine('LINE TOO WEAK!', `${formatWeightKg(game.weight)} SNAPPED ${ln.short} (${ln.maxKg}kg MAX)`, true);
          } else if (rodOverload > 1.0) {
            snapLine('ROD OVERLOADED!', `${formatWeightKg(game.weight)} TOO HEAVY FOR ${rod.short} (${rod.maxKg}kg MAX)`, true);
          } else {
            snapLine('LINE SNAPPED!', 'EASE OFF WHEN THE FISH RUNS', true);
          }
        } else if (game.slack > slackLimit) {
          snapLine('HOOK SPAT!', 'KEEP STEADY PRESSURE ON THE LINE');
        } else if (game.jumpStrain > jumpGrace) {
          snapLine('THROWN ON JUMP!', 'EASE OFF REELING DURING JUMPS');
        } else if (game.fishDistance > game.maxFishDistance + 16) {
          snapLine('SPOOLED!', 'REEL IN BETWEEN RUNS', true);
        } else if (game.fishDistance <= 1.8) {
          completeCatch();
        }
    }
