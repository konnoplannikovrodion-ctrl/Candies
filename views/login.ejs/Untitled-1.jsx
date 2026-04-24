<%- include('partials/header') %>

<div class="auth-page">
  <div class="auth-card">
    <h1>Вход в аккаунт</h1>
    
    <% if (typeof error !== 'undefined' && error) { %>
      <div class="alert alert-error"><%= error %></div>
    <% } %>

    <form action="/auth/login" method="POST" class="auth-form">
      <input type="hidden" name="_csrf" value="<%= csrfToken %>">
      
      <div class="form-group">
        <label for="username">Никнейм</label>
        <input type="text" id="username" name="username" required minlength="3" placeholder="Ваш никнейм">
      </div>

      <div class="form-group">
        <label for="password">Пароль</label>
        <input type="password" id="password" name="password" required minlength="6" placeholder="Ваш пароль">
      </div>

      <button type="submit" class="btn btn-primary btn-full">Войти</button>
    </form>

    <p class="auth-link">Нет аккаунта? <a href="/auth/register">Зарегистрироваться</a></p>
  </div>
</div>

<%- include('partials/footer') %>
