<%- include('../partials/header') %>

<div class="admin-page">
  <h1>Управление конфетами</h1>
  
  <nav class="admin-nav">
    <ul>
      <li><a href="/admin">Главная</a></li>
      <li><a href="/admin/users">Пользователи</a></li>
      <li><a href="/admin/candies" class="active">Конфеты</a></li>
      <li><a href="/admin/settings">Настройки</a></li>
      <li><a href="/admin/deposits">Заявки на пополнение</a></li>
      <li><a href="/admin/transactions">Транзакции</a></li>
    </ul>
  </nav>

  <div class="admin-actions">
    <button class="btn btn-primary" id="showAddCandyBtn">➕ Добавить конфету</button>
  </div>

  <div class="admin-table-wrapper">
    <table class="admin-table">
      <thead>
        <tr>
          <th>Изображение</th>
          <th>Название</th>
          <th>Редкость</th>
          <th>Вес</th>
          <th>Кулдаун (ч)</th>
          <th>Активна</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <% if (typeof candies !== 'undefined') { %>
          <% candies.forEach(function(candy) { %>
            <tr>
              <td><img src="<%= candy.imageUrl %>" alt="<%= candy.name %>" class="candy-thumb" onerror="this.src='/images/candy-default.png'"></td>
              <td><%= candy.name %></td>
              <td><span class="rarity-badge <%= candy.rarity %>"><%= candy.rarity %></span></td>
              <td><%= candy.weight %></td>
              <td><%= candy.dropCooldown %></td>
              <td><%= candy.isActive ? '✅' : '❌' %></td>
              <td>
                <button class="btn btn-sm btn-secondary edit-candy-btn"
                        data-id="<%= candy._id %>"
                        data-name="<%= candy.name %>"
                        data-image="<%= candy.imageUrl %>"
                        data-rarity="<%= candy.rarity %>"
                        data-weight="<%= candy.weight %>"
                        data-cooldown="<%= candy.dropCooldown %>"
                        data-active="<%= candy.isActive %>">
                  ✏️
                </button>
              </td>
            </tr>
          <% }); %>
        <% } %>
      </tbody>
    </table>
  </div>
</div>

<!-- Модальное окно добавления/редактирования конфеты -->
<div id="editCandyModal" class="modal">
  <div class="modal-content">
    <span class="modal-close">&times;</span>
    <h2 id="candyModalTitle">Добавить конфету</h2>
    <form id="editCandyForm">
      <input type="hidden" name="_csrf" value="<%= csrfToken %>">
      <input type="hidden" id="editCandyId" name="candyId">
      
      <div class="form-group">
        <label for="candyName">Название</label>
        <input type="text" id="candyName" name="name" required>
      </div>

      <div class="form-group">
        <label for="candyImageUrl">URL изображения</label>
        <input type="text" id="candyImageUrl" name="imageUrl" placeholder="/images/candy-default.png">
      </div>

      <div class="form-group">
        <label for="candyRarity">Редкость</label>
        <select id="candyRarity" name="rarity" required>
          <option value="обычная">Обычная</option>
          <option value="необычная">Необычная</option>
          <option value="редкая">Редкая</option>
          <option value="эпическая">Эпическая</option>
          <option value="легендарная">Легендарная</option>
        </select>
      </div>

      <div class="form-group">
        <label for="candyWeight">Вес выпадения</label>
        <input type="number" id="candyWeight" name="weight" min="1" value="50" required>
      </div>

      <div class="form-group">
        <label for="candyCooldown">Кулдаун дропа (часы)</label>
        <input type="number" id="candyCooldown" name="dropCooldown" min="0.1" step="0.1" value="3" required>
      </div>

      <div class="form-group checkbox-group">
        <label>
          <input type="checkbox" id="candyIsActive" name="isActive" value="true" checked>
          Активна
        </label>
      </div>

      <button type="submit" class="btn btn-primary btn-full" id="candySubmitBtn">Создать</button>
    </form>
    <div id="editCandyResult" class="form-result"></div>
  </div>
</div>

<%- include('../partials/footer') %>
