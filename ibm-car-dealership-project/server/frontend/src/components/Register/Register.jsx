import React, { useState } from 'react';
import { api } from '../../api';

export default function Register() {
  const [form, setForm] = useState({
    username: '',
    first_name: '',
    last_name: '',
    email: '',
    password: ''
  });
  const [message, setMessage] = useState('');

  function update(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    try {
      await api('/api/csrf/');
      const token = document.cookie
        .split('; ')
        .find((cookie) => cookie.startsWith('csrftoken='))
        ?.split('=')[1];

      const result = await api('/api/register/', {
        method: 'POST',
        headers: { 'X-CSRFToken': token },
        body: JSON.stringify(form)
      });
      setMessage(result.message);
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main>
      <form className="panel" onSubmit={submit}>
        <h1>Sign-up</h1>

        <label>
          Username
          <input name="username" value={form.username} onChange={update} required />
        </label>

        <label>
          First Name
          <input name="first_name" value={form.first_name} onChange={update} required />
        </label>

        <label>
          Last Name
          <input name="last_name" value={form.last_name} onChange={update} required />
        </label>

        <label>
          Email
          <input type="email" name="email" value={form.email} onChange={update} required />
        </label>

        <label>
          Password
          <input type="password" name="password" value={form.password} onChange={update} required />
        </label>

        <button type="submit">Register</button>
        <p>{message}</p>
      </form>
    </main>
  );
}
