
import React from "react";
import "./CreateTicket.css";

const ticketSections = [
  {
    title: "Account Opening",
    icon: "fa-solid fa-circle-plus",
    topics: [
      "Online Account Opening",
      "Offline Account Opening",
      "Company, Partnership and HUF Account Opening",
      "NRI Account Opening",
      "Charges at Zerodha",
      "Zerodha IDFC FIRST Bank 3-in-1 Account",
      "Getting Started",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-solid fa-user",
    topics: [
      "Login Credentials",
      "Account Modification and Segment Addition",
      "DP ID and bank details",
      "Your Profile",
      "Transfer and conversion of shares",
    ],
  },
  {
    title: "Your Zerodha Account",
    icon: "fa-solid fa-chart-column",
    topics: [
      "Margin/leverage, Product and Order types",
      "Kite Web and Mobile",
      "Trading FAQs",
      "Corporate Actions",
      "Sentinel",
      "Kite API",
      "Pi and other platform",
      "Stockreports+",
      "GTT",
    ],
  },
  {
    title: "Funds",
    icon: "fa-regular fa-credit-card",
    topics: [
      "Adding Funds",
      "Fund Withdrawal",
      "eMandates",
      "Adding Bank Accounts",
    ],
  },
  {
    title: "Console",
    icon: "fa-solid fa-circle-notch",
    topics: [
      "Reports",
      "Ledger",
      "Portfolio",
      "60 Day Challenge",
      "IPO",
      "Referral Program",
    ],
  },
  {
    title: "Coin",
    icon: "fa-regular fa-circle",
    topics: [
      "Understanding Mutual Funds",
      "About Coin",
      "Buying and Selling through Coin",
      "Starting an SIP",
      "Managing your Portfolio",
      "Coin App",
      "Moving to Coin",
      "Government Securities",
    ],
  },
];

function CreateTICKET() {
  return (
    <div className="ticket-page container">
      <h2 className="ticket-heading mb-5 py-2" class='fs-2'>
        To create a ticket, select a relevant topic
      </h2>

      <div className="row ticket-grid">
        {ticketSections.map((section, index) => (
          <div
            className="col-12 col-sm-6 col-lg-4 ticket-column"
            key={`${section.title}-${index}`}
          >
            <div className="ticket-section">
              <h4 className="ticket-section-title">
                <i className={section.icon}></i>
                <span>{section.title}</span>
              </h4>

              <ul className="ticket-topic-list">
                {section.topics.map((topic) => (
                  <li key={topic}>
                    <a
                      href={`#${topic
                        .toLowerCase()
                        .replace(/[^a-z0-9]+/g, "-")
                        .replace(/^-|-$/g, "")}`}
                      onClick={(e) => e.preventDefault()}
                    >
                      {topic}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTICKET;
