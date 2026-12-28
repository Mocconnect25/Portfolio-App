import React from 'react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../components/Layout';
import NotFound from './NotFound';

const PLAY_STORE = 'https://play.google.com/store/apps/details?id=in.mocconnect.app';

/** A shop's shared price list: opens it in the Mocc app, or the Play Store for people without the app. */
export default function JoinList() {
  const { code } = useParams();
  if (!/^[A-Za-z0-9]{16,32}$/.test(code)) return <NotFound />;
  const open =
    `intent://list/join/${code}#Intent;scheme=moc;package=in.mocconnect.app;` +
    `S.browser_fallback_url=${encodeURIComponent(PLAY_STORE)};end`;
  return (
    <>
      <PageHeader title="A shop shared its price list with you" intro="See the items and order from the shop in the Mocc app." />
      <section className="mc-section">
        <div className="container mc-narrow mc-center">
          <a className="mc-btn mc-btn-primary" href={open} rel="noreferrer">
            Open in Mocc
          </a>
          <p className="mc-note" style={{ marginTop: 16 }}>
            Open this page on your Android phone. No Mocc yet? The button takes you to the Play Store: install Mocc, log
            in, then tap the shop&apos;s link again.
          </p>
        </div>
      </section>
    </>
  );
}
