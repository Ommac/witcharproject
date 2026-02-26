import React from "react";

export type DecisionType = "APPROVE" | "OTP" | "BLOCK" | null;

interface ResultBannerProps {
  decision: DecisionType;
  riskScore: number | null;
  behaviorReasons: string[];
  errorMessage: string | null;
  loading: boolean;
}

const ResultBanner: React.FC<ResultBannerProps> = ({
  decision,
  riskScore,
  behaviorReasons,
  errorMessage,
  loading
}) => {
  if (loading) {
    return (
      <div className="banner banner-info">
        <p className="banner-title">Processing payment&hellip;</p>
        <p className="banner-text">Running fraud checks in real time.</p>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="banner banner-error">
        <p className="banner-title">Something went wrong</p>
        <p className="banner-text">{errorMessage}</p>
      </div>
    );
  }

  if (!decision) {
    return null;
  }

  let bannerClass = "banner-info";
  let title = "";
  let description = "";

  if (decision === "APPROVE") {
    bannerClass = "banner-success";
    title = "Payment Approved";
    description = "This transaction looks safe.";
  } else if (decision === "OTP") {
    bannerClass = "banner-warning";
    title = "Verification Required";
    description = "An OTP has been sent to your mobile number.";
  } else {
    bannerClass = "banner-error";
    title = "Payment Blocked";
    description = "This transaction was blocked due to high fraud risk.";
  }

  return (
    <div className={`banner ${bannerClass}`}>
      <p className="banner-title">{title}</p>
      <p className="banner-text">
        {description}{" "}
        {riskScore !== null && (
          <span className="banner-score">Risk score: {riskScore.toFixed(1)}</span>
        )}
      </p>
      {behaviorReasons && behaviorReasons.length > 0 && (
        <ul className="banner-reasons">
          {behaviorReasons.map((reason, idx) => (
            <li key={idx}>{reason}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ResultBanner;

