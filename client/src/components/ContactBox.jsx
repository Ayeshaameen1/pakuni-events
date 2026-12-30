import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../auth/api.js';
import MessageForm from './MessageForm.jsx';
import { Loading } from './States.jsx';

// Contact page: only signed-in users can send, so the reply has somewhere to go
export default function ContactBox() {
  const [user, setUser] = useState(undefined);
  useEffect(() => {
    let current = true;
    api('me').then((data) => current && setUser(data.user)).catch(() => current && setUser(null));
    return () => { current = false; };
  }, []);
  if (user === undefined) return <Loading />;
  if (!user) {
    return (
      <p className="font-body text-body-md text-light-on-surface-variant">
        Please <Link to="/sign-in" state={{ from: '/contact' }} className="text-light-primary hover:underline">sign in</Link> to send a message and read the reply.
      </p>
    );
  }
  return (
    <>
      <MessageForm />
      <Link to="/messages" className="font-label text-label-md text-light-primary hover:underline">See my messages</Link>
    </>
  );
}
