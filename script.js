document.addEventListener('DOMContentLoaded', () => {
  window.addEventListener('load', function () {
    const loader = document.getElementById('loader');
    const content = document.querySelectorAll('.container');

    setTimeout(() => {
      loader.classList.add('hidden');
      content.forEach((el) => {
        el.style.opacity = '1';
        loader.style.display = 'none';
      });
    }, 1500);
  });

  const playBtn = document.querySelector('.play-btn');
  const hatsBtn = document.querySelector('.hats-btn');
  const restartBtn = document.querySelector('.restart-btn');
  const hats = document.querySelectorAll('.hat');
  const containers = document.querySelectorAll('.container');
  const snow = document.querySelectorAll('.snow');
  const marquee = document.querySelector('.marquee');

  hatsBtn.addEventListener('click', () => {
    snow.forEach((snow) => {
      snow.style.opacity = '0';
    })
    setTimeout(() => {
      hats.forEach((hat) => {
        hat.classList.add('active');
      });
    }, 1000);
    hatsBtn.style.display = 'none';
    playBtn.style.display = 'flex';
  });

  playBtn.addEventListener('click', () => {
    containers.forEach((el, ind) => {
      el.innerHTML = '';
      const video = document.createElement('video');
      video.src = `./vid-${ind}.mp4`;
      el.appendChild(video);
      video.setAttribute('loop', 'true');
      video.play();
    });
    marquee.classList.add('active');
    playBtn.style.display = 'none';
    restartBtn.style.display = 'flex';
  });

  restartBtn.addEventListener('click', () => {
    location.reload();
  });
});

