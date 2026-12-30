import React from 'react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../components/Layout';
import { openInMocc } from '../content/company';
import NotFound from './NotFound';

/** A shop's shared price list: opens it in the Mocc app, or the Play Store for people without the app. */
export default function JoinList() {
  const { code } = useParams();
  if (!/^[A-Za-z0-9]{16,32}$/.test(code)) return <NotFound />;
  return (
    <>
      <PageHeader title="A shop shared its price list with you" intro="See the items and order from the shop in the Mocc app." />
      <section className="mc-section">
        <div className="container mc-narrow mc-center">
          <a className="mc-btn mc-btn-primary" href={openInMocc(`list/join/${code}`)} rel="noreferrer">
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
