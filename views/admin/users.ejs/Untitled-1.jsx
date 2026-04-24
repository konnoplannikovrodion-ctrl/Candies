<%- include('../partials/header') %>

<div class="admin-page">
  <h1>Управление пользователями</h1>
  
  <nav class="admin-nav">
    <ul>
      <li><a href="/admin">Главная</a></li>
      <li><a href="/admin/users" class="active">Пользователи</a></li>
      <li><a href="/admin/candies">Конфеты</a></li>
      <li><a href="/admin/settings">Настройки</a></li>
      <li><a href="/admin/deposits">Заявки на пополнение</a></li>
      <li><a href="/admin/transactions">Транзакции</a></li>
    </ul>
  </nav>

  <div class="admin-search">
    <form action="/admin/users" method="GET">
      <input type="text" name="search" placeholder="Поиск по никнейму или email" value="<%= typeof search !== 'undefined' ? search : '' %>">
      <button type="submit" class="btn btn-primary">Поиск</button>
    </form>
  </div>

  <div class="admin-table-wrapper">
    <table class="admin-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Никнейм</th>
          <th>Email</th>
          <th>Баланс</th>
          <th>Клики</th>
          <th>Админ</th>
          <th>Бан</th>
          <th>Дата</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <% if (typeof users !== 'undefined') { %>
          <% users.forEach(function(user) { %>
            <tr>
              <td><%= user._id.toString().slice(-6) %></td>
              <td><%= user.username %></td>
              <td><%= user.email %></td>
              <td><%= user.balance.toFixed(2) %> ₽</td>
              <td><%= user.totalClicks %></td>
              <td><%= user.isAdmin ? '✅' : '❌' %></td>
              <td><%= user.isBanned ? '🚫' : '✅' %></td>
              <td><%= new Date(user.createdAt).toLocaleDateString() %></td>
              <td>
                <button class="btn btn-sm btn-secondary edit-user-btn" 
                        data-id="<%= user._id %>"
                        data-username="<%= user.username %>"
                        data-balance="<%= user.balance %>"
                        data-isadmin="<%= user.isAdmin %>"
                        data-isbanned="<%= user.isBanned %>">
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

<!-- Модальное окно редактирования пользователя -->
<div id="editUserModal" class="modal">
  <div class="modal-content">
    <span class="modal-close">&times;</span>
    <h2>Редактирование пользователя</h2>
    <form id="editUserForm">
      <input type="hidden" name="_csrf" value="<%= csrfToken %>">
      <input type="hidden" id="editUserId" name="userId">
      
      <div class="form-group">
        <label>Никнейм</label>
        <p id="editUsername" class="form-static"></p>
      </div>

      <div class="form-group">
        <label for="editBalance">Баланс</label>
        <input type="number" id="editBalance" name="balance" step="0.01" min="0">
      </div>

      <div class="form-group checkbox-group">
        <label>
          <input type="checkbox" id="editIsAdmin" name="isAdmin" value="true">
          Администратор
        </label>
      </div>

      <div class="form-group checkbox-group">
        <label>
          <input type="checkbox" id="editIsBanned" name="isBanned" value="true">
          Заблокирован
        </label>
      </div>

      <button type="submit" class="btn btn-primary btn-full">Сохранить</button>
    </form>
    <div id="editUserResult" class="form-result"></div>
  </div>
</div>

<%- include('../partials/footer') %>
