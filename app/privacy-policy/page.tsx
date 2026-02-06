export default function PrivacyPolicyPage() {
  return (
    <div className="container mx-auto px-6 py-20 max-w-4xl">
      <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>

      <p className="text-muted-foreground mb-6">
        Last updated: {new Date().toLocaleDateString()}
      </p>

      <section className="space-y-6 text-muted-foreground leading-relaxed">
        <p>
          Ally Spaces ("we", "our", "us") respects your privacy and is committed
          to protecting your personal information. This Privacy Policy explains
          how we collect, use, disclose, and safeguard your data when you visit
          our website or interact with our services.
        </p>

        {/* Information Collection */}
        <h2 className="text-xl font-semibold text-foreground">
          Information We Collect
        </h2>
        <p>
          We may collect personal and business-related information including but
          not limited to:
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>Name, email address, and phone number</li>
          <li>Office preferences, seat requirements, and city selection</li>
          <li>Messages submitted through contact forms or chatbot</li>
          <li>Business details provided for billing or GST purposes</li>
        </ul>

        {/* Usage */}
        <h2 className="text-xl font-semibold text-foreground">
          How We Use Your Information
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>To respond to inquiries and provide workspace recommendations</li>
          <li>To communicate offers, updates, and service-related information</li>
          <li>To generate invoices, quotations, and billing records</li>
          <li>To improve our website, services, and customer experience</li>
        </ul>

        {/* GST */}
        <h2 className="text-xl font-semibold text-foreground">
          GST & Billing Information
        </h2>
        <p>
          If you choose to proceed with a booking or paid service, we may collect
          business details such as company name, billing address, and GST number
          strictly for invoicing, taxation, and compliance with Indian GST laws.
        </p>
        <p>
          GST information is used only for lawful billing purposes and is not
          shared with unauthorized third parties.
        </p>

        {/* Cookies */}
        <h2 className="text-xl font-semibold text-foreground">
          Cookies & Tracking Technologies
        </h2>
        <p>
          We may use cookies and similar technologies to analyze website traffic,
          improve performance, personalize content, and support marketing
          campaigns. You can control cookie usage through your browser settings.
        </p>

        {/* Third Parties */}
        <h2 className="text-xl font-semibold text-foreground">
          Third-Party Services
        </h2>
        <p>
          We may use trusted third-party services such as analytics tools,
          advertising platforms, and chat services (including Smatbot). These
          services may collect information in accordance with their own privacy
          policies. We do not control third-party data practices.
        </p>

        {/* Data Security */}
        <h2 className="text-xl font-semibold text-foreground">
          Data Security
        </h2>
        <p>
          We implement reasonable technical and organizational safeguards to
          protect your personal data from unauthorized access, misuse, loss, or
          disclosure. However, no method of transmission over the internet is
          100% secure.
        </p>

        {/* Legal */}
        <h2 className="text-xl font-semibold text-foreground">
          Legal Compliance
        </h2>
        <p>
          We comply with applicable Indian laws including the Information
          Technology Act, 2000 and relevant data protection regulations. Data may
          be disclosed if required by law or government authorities.
        </p>

        {/* User Rights */}
        <h2 className="text-xl font-semibold text-foreground">
          Your Rights
        </h2>
        <p>
          You have the right to request access, correction, or deletion of your
          personal information. Requests can be made by contacting us using the
          details below.
        </p>

        {/* Contact */}
        <h2 className="text-xl font-semibold text-foreground">
          Contact Us
        </h2>
        <p>
          If you have any questions about this Privacy Policy, data usage, or
          GST-related matters, you can contact us at:
        </p>
        <p className="font-medium text-foreground">
          📧 Email: enquiries@ally-spaces.com
        </p>
      </section>
    </div>
  );
}
