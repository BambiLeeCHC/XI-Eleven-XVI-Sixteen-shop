import { Link } from "react-router-dom";
import { SEO } from "../components/SEO";

export function PoliciesPage() {
  return (
    <>
      <SEO
        title="Privacy & Policies | XI Eleven XVI Sixteen"
        description="How XI Eleven XVI Sixteen handles your information and the policies that govern the house."
        url="/policies"
      />
      <div className="legal-sheet max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <h1 className="clash text-4xl sm:text-5xl mb-6">Privacy & Policies</h1>
        <div className="legal-body space-y-6 text-[15px] leading-relaxed">
          <p className="serif-quiet text-[18px]">
            XI Eleven XVI Sixteen collects only what is required to fulfill a made-to-order garment and to operate the site. We do not sell personal data.
          </p>
          <p>
            Your information is used solely to produce and deliver the piece you request, to communicate about that order, and to improve the experience of the house. Nothing is manufactured or stored until you order it.
          </p>

          <h2 className="text-[16px] font-semibold mt-8">Policies</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <Link to="/privacy" className="underline">
                Privacy Policy
              </Link>{" "}
              — what we collect, how we use it, and your rights.
            </li>
            <li>
              <Link to="/terms" className="underline">
                Terms of Service
              </Link>{" "}
              — the agreement that governs use of the site and purchases.
            </li>
            <li>
              <Link to="/shipping-policy" className="underline">
                Shipping Policy
              </Link>{" "}
              — production times, carriers, and delivery expectations.
            </li>
            <li>
              <Link to="/returns" className="underline">
                Returns & Refunds
              </Link>{" "}
              — how made-to-order pieces are handled if something is not right.
            </li>
          </ul>

          <h2 className="text-[16px] font-semibold mt-8">In short</h2>
          <ul className="list-disc pl-5 space-y-1">
            <li>We never sell your personal information.</li>
            <li>Payment details are handled directly by Stripe and are not stored on our servers.</li>
            <li>Order records are retained only as long as needed for fulfillment, support, and legal compliance.</li>
            <li>Cookies are used for essential site function, session, and limited analytics.</li>
            <li>Questions or rights requests: <a href="mailto:support@xixvi.shop" className="underline">support@xixvi.shop</a></li>
          </ul>

          <p className="text-[13px] mt-10 text-neutral-500">
            XI Eleven XVI Sixteen L.L.C. · Florida, USA · EIN 33-3471366<br />
            Last updated: December 22, 2026
          </p>
        </div>
      </div>
    </>
  );
}
