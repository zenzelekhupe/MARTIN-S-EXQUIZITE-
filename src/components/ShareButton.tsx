"use client";

import { ShareNetworkIcon } from "@phosphor-icons/react";
import { useState } from "react";

export function ShareButton({ title }: { title: string }) {
  const [status, setStatus] = useState("");

  const share = async () => {
    const url = window.location.href.split("#")[0];
    if (navigator.share) {
      // The person closing the share sheet rejects the promise. That is not an error.
      await navigator.share({ title, url }).catch(() => {});
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus("Link copied");
    } catch {
      setStatus(`Copy this link: ${url}`);
    }
  };

  return (
    <div>
      <button type="button" className="btn" data-variant="outline" onClick={share}>
        <ShareNetworkIcon size={20} aria-hidden /> Share this page
      </button>
      <span role="status" style={{ marginLeft: "1rem" }}>
        {status}
      </span>
    </div>
  );
}
