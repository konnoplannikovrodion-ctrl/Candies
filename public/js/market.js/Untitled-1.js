// =============================================
// Логика торговой площадки
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const csrfToken = document.querySelector('input[name="_csrf"]')?.value || '';

  // Форма продажи
  const sellForm = document.getElementById('sellForm');
  const sellResult = document.getElementById('sellResult');

  if (sellForm) {
    sellForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = {
        candyId: formData.get('candyId'),
        quantity: parseInt(formData.get('quantity')) || 1,
        price: parseFloat(formData.get('price')) || 0
      };

      if (!data.candyId) {
        showResult(sellResult, false, 'Выберите предмет');
        return;
      }

      if (data.price <= 0) {
        showResult(sellResult, false, 'Укажите цену больше 0');
        return;
      }

      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Отправка...';

      const result = await sendRequest('/market/sell', 'POST', data);
      
      if (result.success) {
        showResult(sellResult, true, '✅ Лот выставлен на продажу!');
        setTimeout(function() {
          location.reload();
        }, 1500);
      } else {
        showResult(sellResult, false, result.error || 'Ошибка');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Выставить на продажу';
      }
    });
  }

  // Кнопки покупки
  document.querySelectorAll('.buy-btn').forEach(function(btn) {
    btn.addEventListener('click', async function() {
      const listingId = this.dataset.listingId;
      this.disabled = true;
      this.textContent = '⏳...';

      const result = await sendRequest(`/market/buy/${listingId}`, 'POST', {});
      
      if (result.success) {
        alert(result.message);
        location.reload();
      } else {
        alert('❌ ' + (result.error || 'Ошибка'));
        this.disabled = false;
        this.textContent = 'Купить';
      }
    });
  });

  // Кнопки отмены лота
  document.querySelectorAll('.cancel-btn').forEach(function(btn) {
    btn.addEventListener('click', async function() {
      if (!confirm('Отменить лот? Предметы вернутся в инвентарь.')) return;
      
      const listingId = this.dataset.listingId;
      this.disabled = true;
      this.textContent = '⏳...';

      const result = await sendRequest(`/market/cancel/${listingId}`, 'POST', {});
      
      if (result.success) {
        alert(result.message);
        location.reload();
      } else {
        alert('❌ ' + (result.error || 'Ошибка'));
        this.disabled = false;
        this.textContent = 'Отменить';
      }
    });
  });

  // Кнопки продажи из инвентаря
  document.querySelectorAll('.sell-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const candyId = this.dataset.candyId;
      const candyName = this.dataset.candyName;
      const maxQty = this.dataset.maxQty;
      
      // Прокрутка к форме продажи и выбор предмета
      const select = document.getElementById('candyIdSelect');
      const quantityInput = document.getElementById('sellQuantity');
      const priceInput = document.getElementById('sellPrice');
      
      if (select) {
        select.value = candyId;
        if (quantityInput) {
          quantityInput.max = maxQty;
          quantityInput.value = 1;
        }
        if (priceInput) {
          priceInput.focus();
        }
        document.querySelector('.market-sidebar')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
