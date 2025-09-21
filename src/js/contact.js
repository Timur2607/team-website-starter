
(() => {
  const form = document.getElementById('contact-form');
  const res = document.getElementById('form-result');
  if (!form || !res) return;

  const show = (el, flag) => el && (el.hidden = !flag);

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();
    let ok = true;

    show(document.getElementById('err-name'), name.length >= 2 ? false : true);
    ok &&= name.length >= 2;

    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    show(document.getElementById('err-email'), validEmail ? false : true);
    ok &&= validEmail;

    show(document.getElementById('err-message'), message.length >= 5 ? false : true);
    ok &&= message.length >= 5;

    if (!ok) { res.textContent = "Проверьте поля формы"; return; }

    // Имитируем запрос на сервер
    await new Promise(r => setTimeout(r, 400));
    res.textContent = "Спасибо! Сообщение отправлено (демо).";
    form.reset();
  });
})();
