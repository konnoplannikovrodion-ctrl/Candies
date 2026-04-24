<%- include('../partials/header') %>

<div class="admin-page">
  <h1>Заявки на пополнение</h1>
  
  <nav class="admin-nav">
    <ul>
      <li><a href="/admin">Главная</a></li>
      <li><a href="/admin/users">Пользователи</a></li>
      <li><a href="/admin/candies">Конфеты</a></li>
      <li><a href="/admin/settings">Настройки</a></li>
      <li><a href="/admin/deposits" class="active">Заявки на пополнение</a></li>
      <li><a href="/admin/transactions">Транзакции</a></li>
    </ul>
  </nav>

  <div class="admin-table-wrapper">
    <table class="admin-table">
      <thead>
        <tr>
          <th>Дата</th>
          <th>Пользователь</th>
          <th>Сумма</th>
          <th>Номер транзакции</th>
          <th>Статус</th>
          <th>Действия</th>
        </tr>
      </thead>
      <tbody>
        <% if (typeof deposits !== 'undefined') { %>
          <% deposits.forEach(function(deposit) { %>
            <tr class="deposit-<%= deposit.status %>">
              <td><%= new Date(deposit.createdAt).toLocaleString() %></td>
              <td><%= deposit.userId ? deposit.userId.username : 'Неизвестно' %> (<%= deposit.userId ? deposit.userId.email : '?' %>)</td>
              <td><%= deposit.amount %> ₽</td>
              <td><%= deposit.transactionRef %></td>
              <td>
                <% if (deposit.status === 'pending') { %>
                  <span class="status-pending">⏳ Ожидает</span>
                <% } else if (deposit.status === 'approved') { %>
                  <span class="status-approved">✅ Подтверждено</span>
                <% } else { %>
                  <span class="status-rejected">❌ Отклонено</span>
                <% } %>
              </td>
              <td>
                <% if (deposit.status === 'pending') { %>
                  <button class="btn btn-sm btn-success process-deposit-btn" data-id="<%= deposit._id %>" data-action="approve">✅ Подтвердить</button>
                  <button class="btn btn-sm btn-danger process-deposit-btn" data-id="<%= deposit._id %>" data-action="reject">❌ Отклонить</button>
                <% } else { %>
                  <%= deposit.adminComment || '-' %>
                <% } %>
              </td>
            </tr>
          <% }); %>
        <% } %>
      </tbody>
    </table>
  </div>
</div>

<%- include('../partials/footer') %>
