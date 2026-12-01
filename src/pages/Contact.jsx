import PageShell from '../components/PageShell';
import FxCard from '../components/FxCard';
import ContactLink from '../components/ContactLink';
import { SITE } from '../data/site';

export default function Contact() {
  return (
    <PageShell
      id="page-contact"
      metaTitle="Contact"
      metaDescription="Tell us what you want to achieve. We reply within one working day."
      eyebrow="Get in touch"
      title={<>Let’s <span className="text-accent">talk</span></>}
      lead="Tell us what you want to achieve. We reply within one working day."
    >
      <div className="panel-grid">
        <FxCard className="glass-card spotlight spotlight--soft">
          <h3>Email</h3>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </FxCard>
        <FxCard className="glass-card spotlight spotlight--soft">
          <h3>Phone</h3>
          <p>
            <a href={SITE.phoneHref}>{SITE.phoneDisplay}</a>
          </p>
        </FxCard>
        <FxCard className="glass-card spotlight spotlight--soft">
          <h3>Enquiry form</h3>
          <p>
            <ContactLink>Fill in the form below ↓</ContactLink>
          </p>
        </FxCard>
      </div>
    </PageShell>
  );
}
