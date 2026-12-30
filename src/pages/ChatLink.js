import React from 'react';
import { useParams } from 'react-router-dom';
import { PageHeader } from '../components/Layout';
import { openInMocc } from '../content/company';
import NotFound from './NotFound';

/** A link to the chat with a phone number (/chat/919876543210): opens it in the Mocc app, or the Play Store. */
export default function ChatLink() {
  const { phone } = useParams();
  const number = /^(?:91|0)?(\d{10})$/.exec(phone.replace(/\D/g, ''))?.[1];
  if (!number) return <NotFound />;
  return (
    <>
      <PageHeader title={`Chat on Mocc with +91 ${number.slice(0, 5)} ${number.slice(5)}`} intro="Send a message in the Mocc app." />
      <section className="mc-section">
        <div className="container mc-narrow mc-center">
          <a className="mc-btn mc-btn-primary" href={openInMocc(`chat/91${number}`)} rel="noreferrer">
            Open chat
          </a>
          <p className="mc-note" style={{ marginTop: 16 }}>
            Open this page on your Android phone. No Mocc yet? The button takes you to the Play Store: install Mocc, log
            in, then tap the link again.
          </p>
        </div>
      </section>
    </>
  );
}
