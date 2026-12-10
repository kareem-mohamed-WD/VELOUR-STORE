function CustomerSupport() {
  const phoneNumber = "+201228063397";

  const whatsappMessage = encodeURIComponent(
    "Hello VELOUR Team! I need assistance with my order.",
  );

  return (
    <div className="customer-support">
      {/* Customer Service Call */}
      <a
        href={`tel:+${phoneNumber}`}
        className="support-button call-button"
        aria-label="Call Customer Service"
      >
        <i className="fa-solid fa-headset"></i>
        <span className="support-tooltip">CUSTOMER SERVICE</span>
      </a>

      {/* WhatsApp */}
      <a
        href={`https://wa.me/${phoneNumber}?text=${whatsappMessage}`}
        target="_blank"
        rel="noopener noreferrer"
        className="support-button whatsapp-button"
        aria-label="Chat with us on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
        <span className="support-tooltip">CHAT WITH US</span>
      </a>
    </div>
  );
}

export default CustomerSupport;
