import React from 'react';

export default function LoginForm() {
  return (
    <form>
      <input placeholder="Email" name="email" />
      <input placeholder="Password" name="password" type="password" />
      <button type="submit">Sign in</button>
    </form>
  );
}
