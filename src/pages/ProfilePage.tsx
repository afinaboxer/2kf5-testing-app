import { useContext } from 'react';
import { PageTitle } from '../components/PageTitle';
import { UsernameContext } from '../context'; 

export function ProfilePage() {
  const username = useContext(UsernameContext); 

  return (
    <section>
      <PageTitle>Профиль</PageTitle>
      <div style={{ marginTop: '20px', fontSize: '18px' }}>
        Привет, <strong>{username}</strong>!
      </div>
    </section>
  );
}