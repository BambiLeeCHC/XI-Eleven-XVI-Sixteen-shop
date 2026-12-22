import { Link } from "react-router-dom";
import { CREST_URL } from "../lib/brand";

export function StoreFooter() {
  return (
    <footer className="guest-footer mt-auto">
      <div className="flex flex-col md:flex-row justify-between items-start gap-10 px-7 py-10">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={CREST_URL} alt="" className="h-10 w-auto" />
            <span className="shop-mark">xixvi.shop</span>
          </div>
          <p className="serif-quiet text-[16px] guest-footer__lede">
            XI Eleven XVI Sixteen. Made when you order it.
          </p>
          <p className="text-[11px] mt-4 guest-footer__fine">
            XI Eleven XVI Sixteen L.L.C.
            <br />
            Florida, USA
          </p>
          <div className="mt-6 space-y-1 text-[11px] guest-footer__fine max-w-xs">
            <p>We never sell your personal information.</p>
            <p>Your data is used only to make and deliver your piece, communicate about your order, and improve the house.</p>
            <p>Made to order. Nothing is stored until you request it.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
          <div className="flex flex-col gap-2 serif-quiet text-[16px]">
            <Link to="/shop">Shop all</Link>
            <Link to="/journal">Journal</Link>
            <Link to="/chart">True North</Link>
            <Link to="/about">About</Link>
          </div>
          <div className="flex flex-col gap-2 serif-quiet text-[16px]">
            <Link to="/size-guide">Size guide</Link>
            <Link to="/contact">Contact</Link>
            <a href="mailto:support@xixvi.shop">support@xixvi.shop</a>
            <a
              href="https://instagram.com/xielevenxvisixteen"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
          </div>
          <div className="flex flex-col gap-2 serif-quiet text-[16px]">
            <Link to="/policies">Privacy & Policies</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/shipping-policy">Shipping</Link>
            <Link to="/returns">Returns</Link>
          </div>
        </div>
      </div>
      <div className="guest-footer__bar flex justify-between items-center px-7 py-5">
        <span className="shop-mark text-[16px]">xixvi.shop</span>
        <span className="serif-quiet text-[14px] guest-footer__fine">
          © 2026 XI Eleven XVI Sixteen L.L.C.
        </span>
      </div>
    </footer>
  );
}
