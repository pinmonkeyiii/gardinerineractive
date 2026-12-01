import React from "react";
import { trackAmazonAuthorClick } from "../lib/analytics";

export default function AmazonAuthorLink({ placement, className }) {
    return (
        <a href="https://www.amazon.com/author/bcolegardiner"
            target="_blank" rel="noopener noreferrer"
            onClick={() => trackAmazonAuthorClick(placement)}
            className={className}>
            Follow me on Amazon ↗
        </a>
    );
}
