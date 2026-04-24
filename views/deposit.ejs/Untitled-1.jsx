<%- include('partials/header') %>

<div class="deposit-page">
  <h1>Пополнение счёта</h1>

  <div class="deposit-layout">
    <div class="bank-details">
      <h2>Банковские реквизиты</h2>
      <div class="bank-card">
        <div class="bank-field">
          <span class="field-label">Банк:</span>
          <span class="field-value"><%= typeof bankName !== 'undefined' ? bankName : 'Банк' %></span>
        </div>
        <div class="bank-field">
          <span class="field-label">Получатель:</span>
          <span class="field-value"><%= typeof bankHolder !== 'undefined' ? bankHolder : 'Иванов И.И.' %></span>
        </div>
        <div class="bank-field">
          <span class="field-label">Номер карты:</span>
          <span class="field-value card-number"><%= typeof bankCardNumber !== 'undefined' ? bankCardNumber : '0000 0000 0000 0000' %></span>
        </div>
      </div>
      <p class="bank-hint">Переведите желаемую сумму по указанным реквизитам, затем заполните форму ниже.</p>
    </div>

    <div class="deposit-form-section">
      <h2>Сообщить о переводе</h2>
      <form id="depositForm" class="deposit-form">
        <input type="hidden" name="_csrf" value="<%= csrfToken %>">
        
        <div class="form-group">
          <label for="depositAmount">Сумма пополнения (₽)</label>
          <input type="number" id="depositAmount" name="amount" min="1" step="1" required placeholder="100">
        </div>

        <div class="form-group">
          <label for="transactionRef">Номер транзакции / Комментарий</label>
          <input type="text" id="transactionRef" name="transactionRef" required placeholder="Номер перевода из банка">
        </div>

        <button type="submit" class="btn btn-primary btn-full">Отправить заявку</button>
      </form>
      <div id="depositResult" class="deposit-result"></div>
    </div>
  </div>

  <div class="deposit-history">
    <h2>Мои заявки</h2>
    <% if (typeof myRequests !== 'undefined' && myRequests.length > 0) { %>
      <div class="requests-table-wrapper">
        <table class="requests-table">
          <thead>
            <tr>
              <th>Дата</th>
              <th>Сумма</th>
              <th>Статус</th>
              <th>Комментарий</th>
            </tr>
          </thead>
          <tbody>
            <% myRequests.forEach(function(req) { %>
              <tr>
                <td><%= new Date(req.createdAt).toLocaleDateString() %></td>
                <td><%= req.amount %> ₽</td>
                <td>
                  <% if (req.status === 'pending') { %>
                    <span class="status-pending">⏳ На рассмотрении</span>
                  <% } else if (req.status === 'approved') { %>
                    <span class="status-approved">✅ Подтверждено</span>
                  <% } else { %>
                    <span class="status-rejected">❌ Отклонено</span>
                  <% } %>
                </td>
                <td><%= req.adminComment || '-' %></td>
              </tr>
            <% }); %>
          </tbody>
        </table>
      </div>
    <% } else { %>
      <p class="empty-state">У вас пока нет заявок на пополнение</p>
    <% } %>
  </div>
</div>

<%- include('partials/footer') %>
