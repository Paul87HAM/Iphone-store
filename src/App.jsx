import { useState } from 'react';
import Loader from './components/Loader.jsx';
import Curtain from './components/Curtain.jsx';
import Store from './pages/store/Store.jsx';

export default function App() {
  const [ready, setReady] = useState(false);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Loader subtitle="Cape Town's iPhone specialists" onDone={() => setReady(true)} />
      <Curtain />
      <Store ready={ready} />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
