// =============================================
// Логика пополнения баланса
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const depositForm = document.getElementById('depositForm');
  const depositResult = document.getElementById('depositResult');

  if (depositForm) {
    depositForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = {
        amount: parseFloat(formData.get('amount')) || 0,
        transactionRef: formData.get('transactionRef') || ''
      };

      if (data.amount < 1) {
        showResult(depositResult, false, 'Минимальная сумма: 1 монета');
        return;
      }

      if (data.transactionRef.length < 3) {
        showResult(depositResult, false, 'Укажите номер транзакции (минимум 3 символа)');
        return;
      }

      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Отправка...';

      const result = await sendRequest('/deposit', 'POST', data);

      if (result.success) {
        showResult(depositResult, true, '✅ Заявка отправлена на рассмотрение!');
        this.reset();
        setTimeout(() => location.reload(), 2000);
      } else {
        showResult(depositResult, false, result.error || 'Ошибка');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Отправить заявку';
      }
    });
  }
});
