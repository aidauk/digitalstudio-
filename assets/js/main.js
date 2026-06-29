function openTelegramForm(message) {
  window.open('https://t.me/dadauk?text=' + encodeURIComponent(message), '_blank');
}

function submitTelegramForm() {
  const name = document.getElementById('qname').value.trim();
  const phone = document.getElementById('qphone').value.trim();
  const service = document.getElementById('qservice').value.trim();
  const hello = document.documentElement.lang === 'uz' ? 'Assalomu alaykum!' : 'Здравствуйте!';
  const need = document.documentElement.lang === 'uz' ? 'Menga maslahat kerak.' : 'Мне нужна консультация.';
  if (!name || !phone) {
    alert(document.documentElement.lang === 'uz' ? 'Ism va telefonni kiriting' : 'Заполните имя и телефон');
    return;
  }
  const text = hello + '\n\n👤 ' + (document.documentElement.lang === 'uz' ? 'Ism' : 'Имя') + ': ' + name +
    '\n📞 ' + (document.documentElement.lang === 'uz' ? 'Telefon' : 'Телефон') + ': ' + phone +
    (service ? '\n🛠 ' + (document.documentElement.lang === 'uz' ? 'Xizmat' : 'Услуга') + ': ' + service : '') +
    '\n\n' + need;
  window.open('https://t.me/dadauk?text=' + encodeURIComponent(text), '_blank');
  document.getElementById('qname').value = '';
  document.getElementById('qphone').value = '';
  document.getElementById('qservice').value = '';
}
