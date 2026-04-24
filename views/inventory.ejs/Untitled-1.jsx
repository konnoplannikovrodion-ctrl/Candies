<%- include('partials/header') %>

<div class="inventory-page">
  <h1>Хранилище</h1>

  <div class="inventory-filters">
    <form action="/profile/inventory" method="GET" class="filter-form">
      <div class="filter-group">
        <label for="rarity">Редкость:</label>
        <select name="rarity" id="rarity">
          <option value="all" <%= currentRarity === 'all' ? 'selected' : '' %>>Все</option>
          <option value="обычная" <%= currentRarity === 'обычная' ? 'selected' : '' %>>Обычная</option>
          <option value="необычная" <%= currentRarity === 'необычная' ? 'selected' : '' %>>Необычная</option>
          <option value="редкая" <%= currentRarity === 'редкая' ? 'selected' : '' %>>Редкая</option>
          <option value="эпическая" <%= currentRarity === 'эпическая' ? 'selected' : '' %>>Эпическая</option>
          <option value="легендарная" <%= currentRarity === 'легендарная' ? 'selected' : '' %>>Легендарная</option>
        </select>
      </div>
      <div class="filter-group">
        <input type="text" name="search" placeholder="Поиск по названию" value="<%= searchQuery %>">
      </div>
      <button type="submit" class="btn btn-primary">Фильтр</button>
    </form>
  </div>

  <div class="inventory-grid">
    <% if (typeof inventoryItems !== 'undefined' && inventoryItems.length > 0) { %>
      <% inventoryItems.forEach(function(item) { %>
        <%```html
        <% if (item.candyId) { %>
          <div class="inventory-card" data-candy-id="<%= item.candyId._id %>">
            <div class="inventory-card-image">
              <img src="<%= item.candyId.imageUrl %>" alt="<%= item.candyId.name %>" onerror="this.src='/images/candy-default.png'">
            </div>
            <div class="inventory-card-info">
              <h3><%= item.candyId.name %></h3>
              <span class="rarity-badge <%= item.candyId.rarity %>"><%= item.candyId.rarity %></span>
              <span class="quantity-badge">x<%= item.quantity %></span>
            </div>
            <div class="inventory-card-actions">
              <button class="btn btn-sm btn-secondary sell-btn" 
                      data-candy-id="<%= item.candyId._id %>"
                      data-candy-name="<%= item.candyId.name %>"
                      data-max-qty="<%= item.quantity %>">
                Продать
              </button>
            </div>
          </div>
        <% } %>
      <% }); %>
    <% } else { %>
      <div class="empty-state">
        <p>😢 В хранилище пока пусто</p>
        <a href="/game" class="btn btn-primary">Идти за дропами!</a>
      </div>
    <% } %>
  </div>
</div>

<script src="/js/market.js"></script>

<%- include('partials/footer') %>
