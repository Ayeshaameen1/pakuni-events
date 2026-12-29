import React, { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { routes } from './routes.jsx';
import './index.css';

function Page({ title, children }) {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = title;
    window.scrollTo(0, 0);
  }, [title, pathname]);
  return children;
}

// Forms that are not wired up yet must not reload the page
document.addEventListener('submit', (event) => event.preventDefault());

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {routes.map(({ path, title, element }) => (
          <Route key={path} path={path} element={<Page title={title}>{element}</Page>} />
        ))}
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
