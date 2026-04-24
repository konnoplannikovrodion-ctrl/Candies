<%- include('partials/header') %>

<div class="auth-page">
  <div class="auth-card">
    <h1>Регистрация</h1>
    
    <% if (typeof error !== 'undefined' && error) { %>
      <div class="alert alert-error"><%= error %></div>
    <% } %>

    <form action="/auth/register" method="POST" class="auth-form">
      <input type="hidden" name="_csrf" value="<%= csrfToken %>">
      
      <div class="form-group">
        <label for="username">Никнейм</label>
        <input type="text" id="username" name="username" required minlength="3" maxlength="20" placeholder="Ваш никнейм">
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input type="email" id="email" name="email" required placeholder="your@email.com">
      </div>

      <div class="form-group">
        <label for="password">Пароль</label>
        <input type="password" id="password" name="password" required minlength="6" placeholder="Минимум 6 символов">
      </div>

      <div class="form-group">
        <label for="password2">Повторите пароль</label>
        <input type="password" id="password2" name="password2" required minlength="6" placeholder="Повторите пароль">
      </div>

      <button type="submit" class="btn btn-primary btn-full">Зарегистрироваться</button>
    </form>

    <p class="auth-link">Уже есть аккаунт? <a href="/auth/login">Войти</a></p>
  </div>
</div>

<%- include('partials/footer') %>
