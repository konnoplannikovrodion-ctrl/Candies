<%- include('partials/header') %>

<div class="game-page">
  <div class="game-stats">
    <div class="stat-card">
      <span class="stat-label">Всего кликов</span>
      <span class="stat-value" id="totalClicks"><%= currentUser.totalClicks %></span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Баланс</span>
      <span class="stat-value"><%= currentUser.balance.toFixed(2) %> ₽</span>
    </div>
    <div class="stat-card">
      <span class="stat-label">Предметов</span>
      <span class="stat-value"><%= typeof inventory !== 'undefined' ? inventory.length : 0 %></span>
    </div>
  </div>

  <div class="game-area">
    <div class="candy-container">
      <img src="/images/candy-main.png" alt="Конфета" class="candy-image" id="clickCandy" onerror="this.src='/images/candy-default.png'">
      <p class="click-hint">Кликай по конфете!</p>
    </div>

    <div class="drop-section">
      <button class="btn btn-primary btn-large" id="getDropBtn">🍬 Получить дроп</button>
      <div id="dropResult" class="drop-result"></div>
    </div>
  </div>

  <div class="inventory-preview">
    <h2>Инвентарь</h2>
    <div class="inventory-grid">
      <% if (typeof inventory !== 'undefined' && inventory.length > 0) { %>
        <% inventory.forEach(function(item) { %>
          <% if (item.candyId) { %>
            <div class="inventory-item" data-candy-id="<%= item.candyId._id %>">
              <img src="<%= item.candyId.imageUrl %>" alt="<%= item.candyId.name %>" onerror="this.src='/images/candy-default.png'">
              <span class="item-name"><%= item.candyId.name %></span>
              <span class="item-rarity <%= item.candyId.rarity %>"><%= item.candyId.rarity %></span>
              <span class="item-quantity">x<%= item.quantity %></span>
            </div>
          <% } %>
        <% }); %>
      <% } else { %>
        <p class="empty-inventory">Инвентарь пуст. Получите дроп!</p>
      <% } %>
    </div>
    <a href="/profile/inventory" class="btn btn-secondary">Полное хранилище</a>
  </div>
</div>

<script src="/js/game.js"></script>

<%- include('partials/footer') %>
