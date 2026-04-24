<%- include('partials/header') %>

<div class="hero-section">
  <div class="hero-content">
    <h1><%= typeof siteTitle !== 'undefined' ? siteTitle : 'Конфеты - Idle Кликер' %></h1>
    <p class="hero-text">
      <%= typeof mainPageText !== 'undefined' ? mainPageText : 'Кликай по конфетам, собирай коллекцию, торгуй на площадке!' %>
    </p>
    <div class="hero-image">
      <img src="<%= typeof mainPageImage !== 'undefined' ? mainPageImage : '/images/candy-hero.png' %>" alt="Конфеты" onerror="this.src='/images/candy-default.png'">
    </div>
    <div class="hero-actions">
      <% if (typeof currentUser !== 'undefined' && currentUser) { %>
        <a href="/game" class="btn btn-primary btn-large">Играть!</a>
      <% } else { %>
        <a href="/auth/register" class="btn btn-primary btn-large">Начать играть</a>
        <a href="/auth/login" class="btn btn-secondary btn-large">Войти</a>
      <% } %>
    </div>
  </div>
</div>

<div class="features-section">
  <div class="feature-card">
    <div class="feature-icon">🖱️</div>
    <h3>Кликай</h3>
    <p>Кликай по конфетам и получай дропы с разной редкостью</p>
  </div>
  <div class="feature-card">
    <div class="feature-icon">🍬</div>
    <h3>Собирай</h3>
    <p>Собирай коллекцию редких и эпических конфет</p>
  </div>
  <div class="feature-card">
    <div class="feature-icon">💰</div>
    <h3>Торгуй</h3>
    <p>Продавай конфеты на торговой площадке и зарабатывай</p>
  </div>
</div>

<%- include('partials/footer') %>
