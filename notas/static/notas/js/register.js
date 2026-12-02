(() => {
        const bird = document.getElementById("crow-bird");
        const backWing = document.getElementById("back-wing");
        const head = document.getElementById("crow-head");
        const pupil = document.getElementById("pupil");
        const eyelid = document.getElementById("eyelid");
        const svg = document.getElementById("geo-crow");

        if (!bird || !head || !pupil || !eyelid || !svg) return;

        const pivotX = 308;
        const pivotY = 157;
        const eyeCenterX = 288;
        const eyeCenterY = 122;

        let targetAngle = 0;
        let currentAngle = 0;
        let targetPupilX = 0;
        let targetPupilY = 0;
        let currentPupilX = 0;
        let currentPupilY = 0;
        let isEscaping = false;
        let targetBirdX = 0;
        let targetBirdY = 0;
        let currentBirdX = 0;
        let currentBirdY = 0;
        let targetBirdOpacity = 1;
        let currentBirdOpacity = 1;
        let targetWingAngle = 0;
        let currentWingAngle = 0;

        window.addEventListener("mousemove", (event) => {
          if (isEscaping) return;

          const rect = svg.getBoundingClientRect();
          if (!rect.width || !rect.height) return;

          const mouseSvgX = (event.clientX - rect.left) * (490 / rect.width);
          const mouseSvgY = (event.clientY - rect.top) * (390 / rect.height);
          const dx = pivotX - mouseSvgX;
          const dy = pivotY - mouseSvgY;

          let degrees = (Math.atan2(dy, dx) * 180) / Math.PI;
          degrees = Math.max(-22, Math.min(25, degrees));
          targetAngle = degrees;

          const eyeDx = mouseSvgX - eyeCenterX;
          const eyeDy = mouseSvgY - eyeCenterY;
          const distance = Math.hypot(eyeDx, eyeDy) || 1;
          const maxOffset = 4.2;

          targetPupilX = (eyeDx / distance) * Math.min(distance * 0.04, maxOffset);
          targetPupilY = (eyeDy / distance) * Math.min(distance * 0.04, maxOffset);
        });

        const passwordInputs = document.querySelectorAll('input[type="password"]');
        passwordInputs.forEach((input) => {
          input.addEventListener("focus", () => {
            isEscaping = true;
            targetBirdX = 560;
            targetBirdY = -60;
            targetBirdOpacity = 0;
            targetAngle = -26;
            targetWingAngle = -22;
            eyelid.setAttribute("opacity", "1");
          });

          input.addEventListener("blur", () => {
            isEscaping = false;
            targetBirdX = 0;
            targetBirdY = 0;
            targetBirdOpacity = 1;
            targetAngle = 0;
            targetWingAngle = 0;
            eyelid.setAttribute("opacity", "0");
          });
        });

        function scheduleBlink() {
          const delay = 2600 + Math.random() * 3400;
          setTimeout(() => {
            if (!isEscaping) {
              eyelid.setAttribute("opacity", "1");
              setTimeout(() => {
                if (!isEscaping) eyelid.setAttribute("opacity", "0");
              }, 130);
            }
            scheduleBlink();
          }, delay);
        }
        scheduleBlink();

        function animate() {
          currentAngle += (targetAngle - currentAngle) * 0.1;
          currentPupilX += (targetPupilX - currentPupilX) * 0.22;
          currentPupilY += (targetPupilY - currentPupilY) * 0.22;

          const birdLerp = isEscaping ? 0.14 : 0.07;
          currentBirdX += (targetBirdX - currentBirdX) * birdLerp;
          currentBirdY += (targetBirdY - currentBirdY) * birdLerp;
          currentBirdOpacity += (targetBirdOpacity - currentBirdOpacity) * 0.18;
          if (Math.abs(targetBirdOpacity - currentBirdOpacity) < 0.01) {
            currentBirdOpacity = targetBirdOpacity;
          }
          currentWingAngle += (targetWingAngle - currentWingAngle) * 0.15;

          bird.setAttribute("transform", `translate(${currentBirdX.toFixed(2)} ${currentBirdY.toFixed(2)})`);
          bird.setAttribute("opacity", currentBirdOpacity.toFixed(2));
          if (backWing) {
            backWing.setAttribute("transform", `rotate(${currentWingAngle.toFixed(2)} 334 158)`);
          }
          head.setAttribute("transform", `rotate(${currentAngle.toFixed(2)} ${pivotX} ${pivotY})`);
          pupil.setAttribute("transform", `translate(${currentPupilX.toFixed(2)} ${currentPupilY.toFixed(2)})`);

          requestAnimationFrame(animate);
        }
        animate();
      })();
