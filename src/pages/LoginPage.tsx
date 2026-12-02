import { useState } from 'react';
import { useNavigate } from 'react-router';
import styled from '@emotion/styled';
import type { Role } from '../types';

const LoginWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f4f9ff;
`;

const FormContainer = styled.form`
  background: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
  display: flex;
  flex-direction: column;
  width: 300px;
  gap: 15px;
`;

const Input = styled.input`
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 16px;
`;

const SubmitButton = styled.button`
  padding: 10px;
  background-color: #0e73f6;
  color: white;
  border: none;
  border-radius: 5px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  &:hover { background-color: #0b5ed7; }
`;

type LoginPageProps = {
  onLogin: (role: Role, name: string) => void;
};

export function LoginPage({ onLogin }: LoginPageProps) {
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Имитация базы данных
    if (login === 'admin' && password === 'admin') {
      onLogin('admin', 'Администратор');
      navigate('/admin', { replace: true });
    } else if (login === 'student' && password === 'student') {
      onLogin('student', 'Студент');
      navigate('/student', { replace: true });
    } else {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <LoginWrapper>
      <FormContainer onSubmit={handleSubmit}>
        <h2 style={{ textAlign: 'center', margin: 0, color: '#111318' }}>Добро пожаловать!</h2>
        
        {error && <p style={{ color: 'red', fontSize: '14px', margin: 0 }}>{error}</p>}
        
        <label>Логин</label>
        <Input 
          type="text" 
          value={login} 
          onChange={(e) => setLogin(e.target.value)} 
          placeholder="Введите логин"
        />
        
        <label>Пароль</label>
        <Input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          placeholder="Введите пароль"
        />
        
        <SubmitButton type="submit">Войти</SubmitButton>
      </FormContainer>
    </LoginWrapper>
  );
}