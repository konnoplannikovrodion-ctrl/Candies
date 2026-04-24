<%- include('../partials/header') %>

<div class="admin-page">
  <h1>Настройки сайта</h1>
  
  <nav class="admin-nav">
    <ul>
      <li><a href="/admin">Главная</a></li>
      <li><a href="/admin/users">Пользователи</a></li>
      <li><a href="/admin/candies">Конфеты</a></li>
      <li><a href="/admin/settings" class="active">Настройки</a></li>
      <li><a href="/admin/deposits">Заявки на пополнение</a></li>
      <li><a href="/admin/transactions">Транзакции</a></li>
    </ul>
  </nav>

  <form id="settingsForm" class="settings-form">
    <input type="hidden" name="_csrf" value="<%= csrfToken %>">

    <h2>Главная страница</h2>
    
    <div class="form-group">
      <label for="siteTitle">Заголовок сайта</label>
      <input type="text" id="siteTitle" name="siteTitle" value="<%= typeof settings.siteTitle !== 'undefined' ? settings.siteTitle : 'Конфеты - Idle Кликер' %>">
    </div>

    <div class="form-group">
      <label for="mainPageText">Текст на главной</label>
      <textarea id="mainPageText" name="mainPageText" rows="3"><%= typeof settings.mainPageText !== 'undefined' ? settings.mainPageText : 'Кликай по конфетам, собирай коллекцию, торгуй на площадке!' %></textarea>
    </div>

    <div class="form-group">
      <label for="mainPageImage">URL изображения на главной</label>
      <input type="text" id="mainPageImage" name="mainPageImage" value="<%= typeof settings.mainPageImage !== 'undefined' ? settings.mainPageImage : '/images/candy-hero.png' %>">
    </div>

    <h2>Торговая площадка</h2>

    <div class="form-group">
      <label for="commissionPercent">Комиссия площадки (%)</label>
      <input type="number" id="commissionPercent" name="commissionPercent" min="0" max="100" step="0.1" value="<%= typeof settings.commissionPercent !== 'undefined' ? settings.commissionPercent : '5' %>">
    </div>

    <div class="form-group">
      <label for="minMarketPrice">Минимальная цена сделки</label>
      <input type="number" id="minMarketPrice" name="minMarketPrice" min="0.01" step="0.01" value="<%= typeof settings.minMarketPrice !== 'undefined' ? settings.minMarketPrice : '0.01' %>">
    </div>

    <h2>Банковские реквизиты</h2>

    <div class="form-group">
      <label for="bankCardNumber">Номер карты</label>
      <input type="text" id="bankCardNumber" name="bankCardNumber" value="<%= typeof settings.bankCardNumber !== 'undefined' ? settings.bankCardNumber : '0000 0000 0000 0000' %>">
    </div>

    <div class="form-group">
      <label for="bankName">Название банка</label>
      <input type="text" id="bankName" name="bankName" value="<%= typeof settings.bankName !== 'undefined' ? settings.bankName : 'Банк' %>">
    </div>

    <div class="form-group">
      <label for="bankHolder">Получатель</label>
      <input type="text" id="bankHolder" name="bankHolder" value="<%= typeof settings.bankHolder !== 'undefined' ? settings.bankHolder : 'Иванов И.И.' %>">
    </div>

    <button type="submit" class="btn btn-primary btn-full">Сохранить настройки</button>
  </form>
  <div id="settingsResult" class="form-result"></div>
</div>

<%- include('../partials/footer') %>
