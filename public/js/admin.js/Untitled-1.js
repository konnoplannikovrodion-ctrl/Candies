// =============================================
// Логика админ-панели
// =============================================

document.addEventListener('DOMContentLoaded', function() {
  const csrfToken = document.querySelector('input[name="_csrf"]')?.value || '';

  // ========== Управление пользователями ==========
  const editUserModal = document.getElementById('editUserModal');
  
  document.querySelectorAll('.edit-user-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const id = this.dataset.id;
      const username = this.dataset.username;
      const balance = this.dataset.balance;
      const isAdmin = this.dataset.isadmin === 'true';
      const isBanned = this.dataset.isbanned === 'true';

      document.getElementById('editUserId').value = id;
      document.getElementById('editUsername').textContent = username;
      document.getElementById('editBalance').value = balance;
      document.getElementById('editIsAdmin').checked = isAdmin;
      document.getElementById('editIsBanned').checked = isBanned;

      editUserModal.classList.add('show');
    });
  });

  const editUserForm = document.getElementById('editUserForm');
  const editUserResult = document.getElementById('editUserResult');

  if (editUserForm) {
    editUserForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const userId = document.getElementById('editUserId').value;
      const data = {
        balance: parseFloat(document.getElementById('editBalance').value) || 0,
        isAdmin: document.getElementById('editIsAdmin').checked ? 'true' : 'false',
        is```javascript
        isBanned: document.getElementById('editIsBanned').checked ? 'true' : 'false'
      };

      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Сохранение...';

      const result = await sendRequest(`/admin/users/${userId}/edit`, 'POST', data);

      if (result.success) {
        showResult(editUserResult, true, '✅ Пользователь обновлён');
        setTimeout(() => location.reload(), 1500);
      } else {
        showResult(editUserResult, false, result.error || 'Ошибка');
        submitBtn.disabled = false;
        submitBtn.textContent = 'Сохранить';
      }
    });
  }

  // ========== Управление конфетами ==========
  const editCandyModal = document.getElementById('editCandyModal');
  const showAddCandyBtn = document.getElementById('showAddCandyBtn');

  if (showAddCandyBtn) {
    showAddCandyBtn.addEventListener('click', function() {
      document.getElementById('candyModalTitle').textContent = 'Добавить конфету';
      document.getElementById('editCandyId').value = '';
      document.getElementById('candyName').value = '';
      document.getElementById('candyImageUrl').value = '';
      document.getElementById('candyRarity').value = 'обычная';
      document.getElementById('candyWeight').value = '50';
      document.getElementById('candyCooldown').value = '3';
      document.getElementById('candyIsActive').checked = true;
      document.getElementById('candySubmitBtn').textContent = 'Создать';
      editCandyModal.classList.add('show');
    });
  }

  document.querySelectorAll('.edit-candy-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.getElementById('candyModalTitle').textContent = 'Редактировать конфету';
      document.getElementById('editCandyId').value = this.dataset.id;
      document.getElementById('candyName').value = this.dataset.name;
      document.getElementById('candyImageUrl').value = this.dataset.image;
      document.getElementById('candyRarity').value = this.dataset.rarity;
      document.getElementById('candyWeight').value = this.dataset.weight;
      document.getElementById('candyCooldown').value = this.dataset.cooldown;
      document.getElementById('candyIsActive').checked = this.dataset.active === 'true';
      document.getElementById('candySubmitBtn').textContent = 'Сохранить';
      editCandyModal.classList.add('show');
    });
  });

  const editCandyForm = document.getElementById('editCandyForm');
  const editCandyResult = document.getElementById('editCandyResult');

  if (editCandyForm) {
    editCandyForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const candyId = document.getElementById('editCandyId').value;
      const isEdit = !!candyId;
      const url = isEdit ? `/admin/candies/${candyId}/edit` : '/admin/candies';
      
      const data = {
        name: document.getElementById('candyName').value,
        imageUrl: document.getElementById('candyImageUrl').value,
        rarity: document.getElementById('candyRarity').value,
        weight: parseInt(document.getElementById('candyWeight').value) || 50,
        dropCooldown: parseFloat(document.getElementById('candyCooldown').value) || 3,
        isActive: document.getElementById('candyIsActive').checked ? 'true' : 'false'
      };

      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Сохранение...';

      const result = await sendRequest(url, 'POST', data);

      if (result.success) {
        showResult(editCandyResult, true, `✅ Конфета ${isEdit ? 'обновлена' : 'создана'}`);
        setTimeout(() => location.reload(), 1500);
      } else {
        showResult(editCandyResult, false, result.error || 'Ошибка');
        submitBtn.disabled = false;
        submitBtn.textContent = isEdit ? 'Сохранить' : 'Создать';
      }
    });
  }

  // ========== Настройки сайта ==========
  const settingsForm = document.getElementById('settingsForm');
  const settingsResult = document.getElementById('settingsResult');

  if (settingsForm) {
    settingsForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const formData = new FormData(this);
      const data = {};
      formData.forEach((value, key) => {
        if (key !== '_csrf') {
          data[key] = value;
        }
      });

      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ Сохранение...';

      const result = await sendRequest('/admin/settings', 'POST', data);

      if (result.success) {
        showResult(settingsResult, true, '✅ Настройки сохранены');
      } else {
        showResult(settingsResult, false, result.error || 'Ошибка');
      }
      
      submitBtn.disabled = false;
      submitBtn.textContent = 'Сохранить настройки';
    });
  }

  // ========== Заявки на пополнение ==========
  document.querySelectorAll('.process-deposit-btn').forEach(function(btn) {
    btn.addEventListener('click', async function() {
      const id = this.dataset.id;
      const action = this.dataset.action;
      const comment = prompt(`Введите комментарий (опционально) для ${action === 'approve' ? 'подтверждения' : 'отклонения'}:`);
      
      this.disabled = true;
      this.textContent = '⏳...';

      const result = await sendRequest(`/admin/deposits/${id}/process`, 'POST', {
        action: action,
        adminComment: comment || ''
      });

      if (result.success) {
        location.reload();
      } else {
        alert('❌ ' + (result.error || 'Ошибка'));
        this.disabled = false;
        this.textContent = action === 'approve' ? '✅ Подтвердить' : '❌ Отклонить';
      }
    });
  });
});
