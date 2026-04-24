<%- include('partials/header') %>

<div class="market-page">
  <h1>Торговая площадка</h1>

  <div class="market-layout">
    <div class="market-listings">
      <h2>Активные лоты</h2>
      <% if (typeof listings !== 'undefined' && listings.length > 0) { %>
        <div class="listings-grid">
          <% listings.forEach(function(listing) { %>
            <% if (listing.candyId && listing.sellerId) { %>
              <div class="listing-card" data-listing-id="<%= listing._id %>">
                <div class="listing-image">
                  <img src="<%= listing.candyId.imageUrl %>" alt="<%= listing.candyId.name %>" onerror="this.src='/images/candy-default.png'">
                </div>
                <div class="listing-info">
                  <h3><%= listing.candyId.name %></h3>
                  <span class="rarity-badge <%= listing.candyId.rarity %>"><%= listing.candyId.rarity %></span>
                  <p class="listing-seller">Продавец: <%= listing.sellerId.username %></p>
                  <p class="listing-quantity">Количество: <%= listing.quantity %></p>
                  <p class="listing-price">Цена: <strong><%= listing.price.toFixed(2) %> ₽</strong></p>
                  
                  <% if (priceHistoryMap && priceHistoryMap[listing.candyId._id]) { %>
                    <div class="price-history">
                      <h4>Цены за 7 дней:</h4>
                      <% priceHistoryMap[listing.candyId._id].forEach(function(day) { %>
                        <div class="price-day">
                          <span class="price-date"><%= day._id %></span>
                          <span class="price-avg">Средняя: <%= day.avgPrice.toFixed(2) %> ₽</span>
                          <span class="price-min">Мин: <%= day.minPrice.toFixed(2) %> ₽</span>
                          <span class="price-max">Макс: <%= day.maxPrice.toFixed(2) %> ₽</span>
                          <span class="price-count">(<%= day.count %> сделок)</span>
                        </div>
                      <% }); %>
                    </div>
                  <% } %>
                </div>
                <div class="listing-actions">
                  <% if (listing.sellerId._id.toString() !== currentUser._id.toString()) { %>
                    <button class="btn btn-primary buy-btn" data-listing-id="<%= listing._id %>">
                      Купить за <%= listing.price.toFixed(2) %> ₽
                    </button>
                  <% } else { %>
                    <button class="btn btn-danger cancel-btn" data-listing-id="<%= listing._id %>">
                      Отменить
                    </button>
                  <% } %>
                </div>
              </div>
            <% } %>
          <% }); %>
        </div>
      <% } else { %>
        <p class="empty-state">На площадке пока нет активных лотов</p>
      <% } %>
    </div>

    <div class="market-sidebar">
      <div class="sell-panel">
        <h2>Выставить на продажу</h2>
        <form id="sellForm" class="sell-form">
          <input type="hidden" name="_csrf" value="<%= csrfToken %>">
          
          <div class="form-group">
            <label for="candyIdSelect">Предмет</label>
            <select id="candyIdSelect" name="candyId" required>
              <option value="">Выберите предмет</option>
              <% if (typeof userInventory !== 'undefined') { %>
                <% userInventory.forEach(function(item) { %>
                  <% if (item.candyId && item.quantity > 0) { %>
                    <option value="<%= item.candyId._id %>" data-max="<%= item.quantity %>">
                      <%= item.candyId.name %> (x<%= item.quantity %>)
                    </option>
                  <% } %>
                <% }); %>
              <% } %>
            </select>
          </div>

          <div class="form-group">
            <label for="sellQuantity">Количество</label>
            <input type="number" id="sellQuantity" name="quantity" min="1" value="1" required>
          </div>

          <div class="form-group">
            <label for="sellPrice">Цена за штуку (₽)</label>
            <input type="number" id="sellPrice" name="price" min="0.01" step="0.01" required placeholder="0.01">
          </div>

          <button type="submit" class="btn btn-primary btn-full">Выставить на продажу</button>
        </form>
        <div id="sellResult" class="sell-result"></div>
      </div>
    </div>
  </div>
</div>

<script src="/js/market.js"></script>

<%- include('partials/footer') %>
