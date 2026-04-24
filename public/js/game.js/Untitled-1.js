// =============================================
// Логика игрового процесса (кликер и дропы)
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const candyImage = document.getElementById('clickCandy');
  const totalClicksEl = document.getElementById('totalClicks');
  const getDropBtn = document.getElementById('getDropBtn');
  const dropResult = document.getElementById('dropResult');

  // Обработка клика по конфете
  if (candyImage) {
    candyImage.addEventListener('click', function(e) {
      // Анимация
      this.classList.remove('clicked');
      void this.offsetWidth; // Перезапуск анимации
      this.classList.add('clicked');

      // Отправка запроса на сервер
      fetch('/game/click', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CSRF-Token': document.querySelector('input[name="_csrf"]')?.value || ''
        }
      })
      .then(response => response.json())
      .then(data => {
        if (data.success && totalClicksEl) {
          totalClicksEl.textContent = data.totalClicks;
        }
      })
      .catch(error => {
        console.error('Ошибка клика:', error);
      });
    });
  }

  // Обработка получения дропа
  if (getDropBtn) {
    getDropBtn.addEventListener('click', function() {
      this.disabled = true;
      this.textContent = '⏳ Получение...';

      fetch('/game/drop', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'CSRF-Token': document.querySelector('input[name="_csrf"]')?.value || ''
        }
      })
      .then(response => response.json())
      .then(data => {
        if (data.success) {
          dropResult.className = 'drop-result success';
          dropResult.innerHTML = `
            <strong>🎉 Вы получили:</strong><br>
            <img src="${data.candy.imageUrl}" alt="${data.candy.name}" style="width:50px;height:50px;object-fit:contain;margin:5px 0;">
            <br>${data.candy.name} <span class="rarity-badge ${data.candy.rarity}">${data.candy.rarity}</span>
            <br>В инвентаре: x${data.quantity}
          `;
          dropResult.style.display = 'block';
          
          // Обновление страницы через 2 секунды для отображения изменений
          setTimeout(function() {
            location.reload();
          }, 2000);
        } else {
          dropResult.className = 'drop-result error';
          dropResult.textContent = '❌ ' + (data.error || 'Ошибка получения дропа');
          dropResult.style.display = 'block';
        }
      })
      .catch(error => {
        dropResult.className = 'drop-result error';
        dropResult.textContent = '❌ Ошибка сети';
        dropResult.style.display = 'block';
      })
      .finally(function() {
        getDropBtn.disabled = false;
        getDropBtn.textContent = '🍬 Получить дроп';
      });
    });
  }
});
