 function goToThankYou() {
      window.location.href = "thankyou.html";
    }

    function moveNo() {
      const noBtn = document.querySelector('.no');
      const container = document.querySelector('.container');

      const maxX = container.clientWidth - noBtn.offsetWidth;
      const maxY = container.clientHeight - noBtn.offsetHeight;

      noBtn.style.position = 'absolute';
      noBtn.style.left = Math.random() * maxX + 'px';
      noBtn.style.top = Math.random() * maxY + 'px';
    }