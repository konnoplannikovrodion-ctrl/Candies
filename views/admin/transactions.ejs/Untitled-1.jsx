<%- include('../partials/header') %>

<div class="admin-page">
  <h1>Все транзакции</h1>
  
  <nav class="admin-nav">
    <ul>
      <li><a href="/admin">Главная</a></li>
      <li><a href="/admin/users">Пользователи</a></li>
      <li><a href="/admin/candies">Конфеты</a></li>
      <li><a href="/admin/settings">Настройки</a></li>
      <li><a href="/admin/deposits">Заявки на пополнение</a></li>
      <li><a href="/admin/transactions" class="active">Транзакции</a></li>
    </ul>
  </nav>

  <div class="admin-table-wrapper">
    <table class="admin-table">
      <thead>
        <tr>
          <th>Дата</th>
          <th>Тип</th>
          <th>От кого</th>
          <th>Кому</th>
          <th>Предмет</th>
          <th>Сумма</th>
          <th>Комиссия</th>
          <th>Описание</th>
        </tr>
      </thead>
      <tbody>
        <% if (typeof transactions !== 'undefined') { %>
          <% transactions.forEach(function(tx) { %>
            <tr>
              <td><%= new Date(tx.createdAt).toLocaleString() %></td>
              <td><%= tx.type %></td>
              <td><%= tx.fromUserId ? tx.fromUserId.username : '-' %></td>
              <td><%= tx.toUserId ? tx.toUserId.username : '-' %></td>
              <td><%= tx.candyId ? tx.candyId.name : '-' %></td>
              <td><%= tx.amount.toFixed(2) %> ₽</td>
              <td><%= tx.fee > 0 ? tx.fee.toFixed(2) + ' ₽' : '-' %></td>
              <td><%= tx.description || '-' %></td>
            </tr>
          <% }); %>
        <% } %>
      </tbody>
    </table>
  </div>
</div>

<%- include('../partials/footer') %>
