<%- include('partials/header') %>

<div class="profile-page">
  <div class="profile-header">
    <h1>Мой профиль</h1>
  </div>

  <div class="profile-grid">
    <div class="profile-card">
      <h3>Личные данные</h3>
      <div class="profile-info">
        <p><strong>Никнейм:</strong> <%= currentUser.username %></p>
        <p><strong>Email:</strong> <%= currentUser.email %></p>
        <p><strong>Дата регистрации:</strong> <%= new Date(currentUser.createdAt).toLocaleDateString() %></p>
      </div>
    </div>

    <div class="profile-card">
      <h3>Статистика</h3>
      <div class="profile-stats">
        <div class="stat">
          <span class="stat-label">Баланс</span>
          <span class="stat-value"><%= currentUser.balance.toFixed(2) %> ₽</span>
        </div>
        <div class="stat">
          <span class="stat-label">Всего кликов</span>
          <span class="stat-value"><%= currentUser.totalClicks %></span>
        </div>
        <div class="stat">
          <span class="stat-label">Типов предметов</span>
          <span class="stat-value"><%= typeof inventoryCount !== 'undefined' ? inventoryCount : 0 %></span>
        </div>
        <div class="stat">
          <span class="stat-label">Всего предметов</span>
          <span class="stat-value"><%= typeof totalItems !== 'undefined' ? totalItems : 0 %></span>
        </div>
      </div>
    </div>

    <div class="profile-card profile-actions">
      <h3>Действия</h3>
      <a href="/profile/inventory" class="btn btn-primary btn-full">📦 Хранилище</a>
      <a href="/deposit" class="btn btn-secondary btn-full">💰 Пополнить счёт</a>
      <a href="/market" class="btn btn-secondary btn-full">🏪 Торговая площадка</a>
    </div>
  </div>

  <div class="transactions-section">
    <h2>История транзакций</h2>
    <% if (typeof recentTransactions !== 'undefined' && recentTransactions.length > 0) { %>
      <div class="transactions-table-wrapper">
        <table class="transactions-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Тип</th>
              <th>Описание</th>
              <th>Сумма</th>
            </tr>
          </thead>
          <tbody>
            <% recentTransactions.forEach(function(tx) { %>
              <tr class="transaction-<%= tx.type %>">
                <td><%= new Date(tx.createdAt).toLocaleDateString() %></td>
                <td>
                  <% if (tx.type === 'buy') { %>Покупка<% } %>
                  <% if (tx.type === 'sell') { %>Продажа<% } %>
                  <% if (tx.type === 'deposit') { %>Пополнение<% } %>
                  <% if (tx.type === 'admin_add') { %>Начисление<% } %>
                  <% if (tx.type === 'admin_remove') { %>Списание<% } %>
                </td>
                <td><%= tx.description || (tx.candyId ? tx.candyId.name : '') %></td>
                <td class="transaction-amount">
                  <% if (tx.type === 'buy' && tx.fromUserId && tx.fromUserId.toString() === currentUser._id.toString()) { %>
                    -<%= tx.amount.toFixed(2) %> ₽
                  <% } else { %>
                    +<%= tx.amount.toFixed(2) %> ₽
                  <% } %>
                </td>
              </tr>
            <% }); %>
          </tbody>
        </table>
      </div>
    <% } else { %>
      <p class="empty-state">История транзакций пуста</p>
    <% } %>
  </div>
</div>

<%- include('partials/footer') %>
