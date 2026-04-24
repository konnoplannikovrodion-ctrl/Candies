<%- include('../partials/header') %>

<div class="admin-page">
  <h1>Админ-панель</h1>
  
  <nav class="admin-nav">
    <ul>
      <li><a href="/admin" class="active">Главная</a></li>
      <li><a href="/admin/users">Пользователи</a></li>
      <li><a href="/admin/candies">Конфеты</a></li>
      <li><a href="/admin/settings">Настройки</a></li>
      <li><a href="/admin/deposits">Заявки на пополнение</a></li>
      <li><a href="/admin/transactions">Транзакции</a></li>
    </ul>
  </nav>

  <div class="admin-stats">
    <div class="admin-stat-card">
      <h3>Пользователей</h3>
      <p class="stat-number"><%= typeof userCount !== 'undefined' ? userCount : 0 %></p>
    </div>
    <div class="admin-stat-card">
      <h3>Конфет</h3>
      <p class="stat-number"><%= typeof candyCount !== 'undefined' ? candyCount : 0 %></p>
    </div>
    <div class="admin-stat-card">
      <h3>Активных лотов</h3>
      <p class="stat-number"><%= typeof activeListings !== 'undefined' ? activeListings : 0 %></p>
    </div>
    <div class="admin-stat-card">
      <h3>Ожидают пополнения</h3>
      <p class="stat-number"><%= typeof pendingDeposits !== 'undefined' ? pendingDeposits : 0 %></p>
    </div>
    <div class="admin-stat-card">
      <h3>Транзакций</h3>
      <p class="stat-number"><%= typeof totalTransactions !== 'undefined' ? totalTransactions : 0 %></p>
    </div>
  </div>
</div>

<%- include('../partials/footer') %>
