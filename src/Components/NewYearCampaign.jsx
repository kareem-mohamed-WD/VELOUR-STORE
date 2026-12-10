import { useEffect, useState } from "react";

const targetDate = new Date("January 1, 2027 00:00:00").getTime();

function CampaignIcon({ name, size = 20 }) {
  const icons = {
    sparkle: (
      <>
        <path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z" />
        <path d="m19 14 1.1 2.9L23 18l-2.9 1.1L19 22l-1.1-2.9L15 18l2.9-1.1L19 14Z" />
      </>
    ),

    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),

    gift: (
      <>
        <rect x="3" y="9" width="18" height="12" rx="2" />
        <path d="M12 9v12M3 13h18" />
        <path d="M12 9H7.5a2.5 2.5 0 1 1 2.5-2.5V9Zm0 0h4.5a2.5 2.5 0 1 0-2.5-2.5V9Z" />
      </>
    ),

    tag: (
      <>
        <path d="M20.5 13.5 13.5 20.5 3 10V3h7l10.5 10.5Z" />
        <circle cx="7.5" cy="7.5" r="1" />
      </>
    ),

    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function NewYearCampaign() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const updateCountdown = () => {
      const now = Date.now();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft(false);
        return;
      }

      setTimeLeft({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  const countdownItems = [
    ["days", "DAYS"],
    ["hours", "HOURS"],
    ["minutes", "MINUTES"],
    ["seconds", "SECONDS"],
  ];

  return (
    <section className="new-year-campaign">
      {/* Announcement Bar */}

      <div className="announcement-bar">
        <div className="announcement-track">
          {[1, 2].map((item) => (
            <div className="announcement-content" key={item}>
              <span>NEW YEAR COLLECTION 2027</span>

              <CampaignIcon name="sparkle" size={13} />

              <span>BUY 3 ITEMS & GET 10% OFF</span>

              <CampaignIcon name="sparkle" size={13} />

              <span>DISCOVER YOUR NEW STYLE</span>

              <CampaignIcon name="sparkle" size={13} />
            </div>
          ))}
        </div>
      </div>

      {/* Hero Campaign */}

      <div className="new-year-hero">
        <div className="new-year-overlay"></div>

        <div className="new-year-content">
          <div className="new-year-label">
            <CampaignIcon name="sparkle" size={15} />
            <span>THE NEW YEAR COLLECTION</span>
            <CampaignIcon name="sparkle" size={15} />
          </div>

          <h1>
            NEW YEAR,
            <br />
            <span>NEW STYLE.</span>
          </h1>

          <p className="new-year-description">
            A fresh beginning deserves a fresh look. Discover timeless pieces
            and exclusive New Year offers.
          </p>

          <a href="#new-year-deals" className="new-year-button">
            EXPLORE THE COLLECTION
            <CampaignIcon name="arrow" size={17} />
          </a>

          {/* Countdown */}

          <div className="countdown-wrapper">
            <div className="countdown-heading">
              <CampaignIcon name="clock" size={16} />
              <span>NEW YEAR ARRIVES IN</span>
            </div>

            {timeLeft === false ? (
              <p className="campaign-ended">HAPPY NEW YEAR 2027</p>
            ) : timeLeft ? (
              <div className="countdown-timer">
                {countdownItems.map(([key, label]) => (
                  <div className="countdown-item" key={key}>
                    <strong>{String(timeLeft[key]).padStart(2, "0")}</strong>

                    <span>{label}</span>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>

        <div className="hero-side-text">VELOUR — EST. 2026</div>
      </div>

      {/* Multi Buy Offer */}

      <div className="multi-buy-offer" id="new-year-deals">
        <div className="offer-icon">
          <CampaignIcon name="gift" size={32} />
        </div>

        <div className="offer-content">
          <span className="offer-eyebrow">EXCLUSIVE NEW YEAR OFFER</span>

          <h2>
            MORE ITEMS.
            <span> MORE SAVINGS.</span>
          </h2>

          <p>Buy 3 items and enjoy 10% OFF your eligible items.</p>

          <div className="offer-note">
            <CampaignIcon name="tag" size={15} />
            <span>SHOP MORE. SAVE MORE.</span>
          </div>
        </div>

        <div className="offer-discount">
          <span className="discount-small">GET</span>
          <strong>10%</strong>
          <span className="discount-bottom">OFF</span>
        </div>
      </div>
    </section>
  );
}

export default NewYearCampaign;
