<%- include('partials/header') %>

<div class="error-page">
  <h1><%= typeof title !== 'undefined' ? title : 'Ошибка' %></h1>
  <p class="error-message"><%= typeof message !== 'undefined' ? message : 'Произошла неизвестная ошибка' %></p>
  <a href="/" class="btn btn-primary">На главную</a>
</div>

<%- include('partials/footer') %>
