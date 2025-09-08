import React from "react";

const Footer = () => {
  return (
    <footer className="custom-footer text-dark py-5">
      <div className="container">
        <div className="text-center mb-4">
          <h1 className="mb-2">FolioAura</h1>
          <p className="mx-auto" style={{ maxWidth: "800px" }}>
            The FolioAura website builder offers a complete solution from
            enterprise-grade infrastructure and business features to advanced
            SEO and marketing tools—enabling anyone to create and grow online.
          </p>
        </div>

        <div className="row text-center text-md-start gy-4">
          <div className="col-6 col-md-2">
            <h5>Product</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Website Templates
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Website Builder
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Website Design
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Domain Names
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Website Accessibility
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Mobile App Builder
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h5>Solutions</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Restaurant Website
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Portfolio Website
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  ECommerce Website
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Student Website
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Logo Maker
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h5>Learn</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Privacy and Security Hub
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  SEO Learning Hub
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-2">
            <h5>Support</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Hire a Professional
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Report Abuse
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  System Status
                </a>
              </li>
            </ul>
          </div>

          <div className="col-12 col-md-4">
            <h5>Company</h5>
            <ul className="list-unstyled">
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Press & Media
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Investor Relations
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Accessibility Statement
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Patent Notice
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Sitemap
                </a>
              </li>
              <li>
                <a href="#" className="text-dark text-decoration-none">
                  Careers
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center border-top pt-4 mt-4 text-center text-md-start">
          <div className="mb-3 mb-md-0">
            <a href="https://facebook.com" className="text-dark me-3">
              <i className="fab fa-facebook"></i>
            </a>
            <a href="https://youtube.com" className="text-dark me-3">
              <i className="fab fa-youtube"></i>
            </a>
            <a href="https://instagram.com" className="text-dark me-3">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://tiktok.com" className="text-dark me-3">
              <i className="fab fa-tiktok"></i>
            </a>
            <a href="https://pinterest.com" className="text-dark me-3">
              <i className="fab fa-pinterest"></i>
            </a>
            <a href="https://twitter.com" className="text-dark me-3">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com" className="text-dark">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>

          <div className="mb-3 mb-md-0">
            <span className="me-3">Terms of Use</span>
            <span className="me-3">Privacy Policy</span>
            <span>© 2006–2025 FolioAura.com, Inc</span>
          </div>

          <div>
            <a href="#" className="text-dark me-3">
              About
            </a>
            <a href="#" className="text-dark">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
