<script>
  const canvas = document.getElementById("fondo-animado");
  const ctx = canvas.getContext("2d");

  let puntos = [];

  function ajustarTamaño() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    puntos = [];

    for (let i = 0; i < 65; i++) {
      puntos.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      });
    }
  }

  function animar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    puntos.forEach((p, i) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
      ctx.fillStyle = "#3b82f6";
      ctx.fill();

      for (let j = i + 1; j < puntos.length; j++) {
        let otro = puntos[j];

        let dx = p.x - otro.x;
        let dy = p.y - otro.y;
        let distancia = Math.sqrt(dx * dx + dy * dy);

        if (distancia < 130) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(otro.x, otro.y);
          ctx.strokeStyle =
            `rgba(59, 130, 246, ${1 - distancia / 130})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    });

    requestAnimationFrame(animar);
  }

  window.addEventListener("resize", ajustarTamaño);

  ajustarTamaño();
  animar();
</script>
