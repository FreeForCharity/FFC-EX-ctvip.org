import type { Metadata } from 'next'
import { siteConfig } from '@/lib/site.config'
import ContactDetails from '@/components/policy/ContactDetails'
import Link from 'next/link'
import { pageMetadata } from '@/lib/pageMetadata'

export const metadata: Metadata = pageMetadata({
  title: 'Cookie Policy',
  description: `Cookie Policy for ${siteConfig.name}`,
  path: '/cookie-policy',
})

// Update this date when the policy changes
const LAST_UPDATED = 'December 24, 2026'

export default function CookiePolicy() {
  return (
    <main id="main-content" className="pt-[140px] pb-[54px]">
      <div className="py-[27px] w-[90%] md:w-[80%] mx-auto">
        <div className="aria-font">
          <h1 className="text-[30px] text-[#333] pb-[10px] leading-[1em] font-[500]">
            <strong>Cookie Policy</strong>
          </h1>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <em>Last Updated: {LAST_UPDATED}</em>
          </p>

          {/* Section 1 */}
          <ol className="list-decimal list-inside pb-[1em]">
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>What Are Cookies?</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Cookies are small text files that are placed on your device when you visit a website.
            They are widely used to make websites work more efficiently and provide information to
            website owners. Cookies can be &quot;persistent&quot; or &quot;session&quot; cookies.
            Persistent cookies remain on your device after you close your browser, while session
            cookies are deleted when you close your browser.
          </p>

          {/* Section 2 */}
          <ol className="list-decimal list-inside pb-[1em]" start={2}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How We Use Cookies</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            This website sets one cookie. It remembers whether you accepted or declined in the
            cookie notice. We do not run analytics, advertising or session recording on this site.
          </p>
          {/* Section 3 */}
          <ol className="list-decimal list-inside pb-[1em]" start={3}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Types of Cookies We Use</strong>
              </h2>
            </li>
          </ol>

          {/* 3.1 Necessary Cookies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>3.1 Necessary Cookies (Always Active)</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            These cookies are essential for the website to function properly. They enable basic
            features like storing your cookie consent preferences. These cookies do not store any
            personally identifiable information and cannot be disabled.
          </p>
          <div className="bg-gray-50 p-4 rounded-lg mb-4 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 pr-4 text-[#333]">Cookie Name</th>
                  <th className="text-left py-2 pr-4 text-[#333]">Purpose</th>
                  <th className="text-left py-2 text-[#333]">Duration</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-2 pr-4 font-mono text-[#666]">cookie-consent</td>
                  <td className="py-2 pr-4 text-[#666]">Stores your cookie preferences</td>
                  <td className="py-2 text-[#666]">12 months</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 3.2 Other companies */}
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>3.2 Services from Other Companies</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Some pages show a service that another company runs. That company may set its own
            cookies when you open the page, and its own privacy policy applies:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Zeffy</strong> runs the donation form on the Donate page.{' '}
              <a
                href="https://www.zeffy.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Zeffy privacy policy
              </a>
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>YouTube</strong> plays the videos on two pages.{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                YouTube privacy policy
              </a>
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              <strong>Google Docs Viewer</strong> shows the newsletter.{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline"
              >
                Google Docs Viewer privacy policy
              </a>
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>3.3 Analytics and Marketing Cookies</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We do not use any. If that changes, we will ask for your consent first and update this
            policy.
          </p>

          {/* Section 4 */}
          <ol className="list-decimal list-inside pb-[1em]" start={4}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>How to Manage Cookies</strong>
              </h2>
            </li>
          </ol>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            You have several options for managing cookies:
          </p>

          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            <strong>4.1 Cookie Notice</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            When you first visit our website, you&apos;ll see a cookie notice with two choices.
            Accept and Decline both store your answer, so the notice stays closed. You can change
            your answer at any time with the Cookie settings link in the footer.
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500] mt-[1em]">
            <strong>4.2 Browser Settings</strong>
          </p>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Most web browsers allow you to control cookies through their settings. You can
            typically:
          </p>
          <ul className="list-disc list-inside space-y-[4px] pb-[1em]">
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              View what cookies are stored and delete them individually
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Block third-party cookies
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Block all cookies from specific websites
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Block all cookies from being set
            </li>
            <li className="text-[14px] text-[#666] leading-[24px] font-[500]">
              Delete all cookies when you close your browser
            </li>
          </ul>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            Please note that if you block all cookies, you may not be able to use all features of
            our website.
          </p>

          {/* Section 5 */}
          <ol className="list-decimal list-inside pb-[1em]" start={5}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Do Not Track and Global Privacy Control</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We do not sell or share personal information as defined by the CCPA/CPRA, and this site
            sets no analytics or advertising cookies, so there is nothing for a Global Privacy
            Control or Do Not Track signal to opt out of. This site does not read those browser
            signals.
          </p>
          {/* Section 6 */}
          <ol className="list-decimal list-inside pb-[1em]" start={6}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Updates to This Cookie Policy</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            We may update this Cookie Policy from time to time to reflect changes in our practices
            or for other operational, legal, or regulatory reasons. Please review this policy
            periodically for changes.
          </p>

          {/* Section 7 */}
          <ol className="list-decimal list-inside pb-[1em]" start={7}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>Contact Us</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            If you have questions about our use of cookies, please contact us:
          </p>
          <ContactDetails />

          {/* Section 8 */}
          <ol className="list-decimal list-inside pb-[1em]" start={8}>
            <li>
              <h2 className="text-[26px] leading-[26px] font-[700] text-[#333] mb-[10px]">
                <strong>More Information</strong>
              </h2>
            </li>
          </ol>
          <p className="text-[14px] text-[#666] pb-[10px] leading-[24px] font-[500]">
            For more information about how we handle your personal data, please see our{' '}
            <Link href="/privacy-policy" className="text-blue-600 underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
