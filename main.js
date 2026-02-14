"use strict;"

// ヘッダーのリンクを全部取得
const links = document.querySelectorAll('header nav a');

links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault(); // デフォルトのジャンプを止める

    const targetId = this.getAttribute('href'); // #menu など
    const target = document.querySelector(targetId);

    target.scrollIntoView({
      behavior: 'smooth'
    });
  });
});

