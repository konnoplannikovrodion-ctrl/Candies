// =============================================
// Основной JavaScript файл
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  // Закрытие модальных окон
  document.querySelectorAll('.modal-close').forEach(function(btn) {
    btn.addEventListener('click', function() {
      this.closest('.modal').classList.remove('show');
    });
  });

  // Закрытие модального окна по клику вне его
  document.querySelectorAll('.modal').forEach(function(modal) {
    modal.addEventListener('click', function(e) {
      if (e.target === this) {
        this.classList.remove('show');
      }
    });
  });

  // Автоматическое скрытие алертов через 5 секунд
  document.querySelectorAll('.alert').forEach(function(alert) {
    setTimeout(function() {
      alert.style.opacity = '0';
      alert.style.transition = 'opacity 0.5s';
      setTimeout(function() {
        alert.style.display = 'none';
      }, 500);
    }, 5000);
  });
});

// Вспомогательная функция для отправки AJAX-запросов
async function sendRequest(url, method, data) {
  try {
    const options = {
      method: method,
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    if (data) {
      options.body = JSON.stringify(data);
    }
    
    const response = await fetch(url, options);
    return await response.json();
  } catch (error) {
    console.error('Ошибка запроса:', error);
    return { success: false, error: 'Ошибка сети' };
  }
}

// Вспомогательная функция для отображения результата
function showResult(element, success, message) {
  element.style.display = 'block';
  element.className = 'form-result ' + (success ? 'success' : 'error');
  element.textContent = message;
  
  if (success) {
    setTimeout(function() {
      element.style.display = 'none';
    }, 3000);
  }
}
