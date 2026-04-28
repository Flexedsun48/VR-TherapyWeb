import { Link } from "react-router";
import { Check } from "lucide-react";

export function Pricing() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Pricing</h1>
          <p className="text-xl text-blue-100">
            Flexible pricing options for clinics, practices, and healthcare systems
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Choose Your Plan</h2>
            <p className="text-xl text-gray-600">
              All plans include full access to our VR therapy platform, training, and support
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="border-2 border-gray-200 rounded-lg p-8 hover:border-blue-600 transition-colors">
              <h3 className="text-2xl mb-2">Solo Practitioner</h3>
              <div className="text-4xl mb-4">
                $299<span className="text-lg text-gray-600">/month</span>
              </div>
              <p className="text-gray-600 mb-6">
                Perfect for individual therapists starting with VR therapy
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>1 therapist license</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Unlimited patient sessions</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>All treatment modules</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Cloud analytics dashboard</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Email support</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>4 hours training</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </button>
            </div>

            <div className="border-2 border-blue-600 rounded-lg p-8 relative bg-blue-50">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm">
                Most Popular
              </div>
              <h3 className="text-2xl mb-2">Group Practice</h3>
              <div className="text-4xl mb-4">
                $799<span className="text-lg text-gray-600">/month</span>
              </div>
              <p className="text-gray-600 mb-6">
                For small to medium practices with multiple clinicians
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Up to 5 therapist licenses</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Unlimited patient sessions</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>All treatment modules</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Advanced analytics</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Priority phone & email support</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>12 hours training</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>EHR integration</span>
                </li>
              </ul>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Get Started
              </button>
            </div>

            <div className="border-2 border-gray-200 rounded-lg p-8 hover:border-blue-600 transition-colors">
              <h3 className="text-2xl mb-2">Enterprise</h3>
              <div className="text-4xl mb-4">Custom</div>
              <p className="text-gray-600 mb-6">
                For hospitals, healthcare systems, and large organizations
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Unlimited therapist licenses</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Unlimited patient sessions</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>All treatment modules</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Custom analytics & reporting</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Dedicated account manager</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Unlimited training</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Full EHR & SSO integration</span>
                </li>
                <li className="flex gap-2">
                  <Check className="text-green-600 flex-shrink-0" size={20} />
                  <span>Custom module development</span>
                </li>
              </ul>
              <Link
                to="/contact"
                className="block w-full text-center bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8 text-center">What's Included</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">VR Hardware Options</h3>
              <p className="text-gray-700 mb-3">
                Software license only, or bundle with VR headsets starting at $399/headset.
              </p>
              <p className="text-sm text-gray-600">
                Compatible headsets: Meta Quest 3, HTC Vive Pro, PlayStation VR2
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">Training & Certification</h3>
              <p className="text-gray-700 mb-3">
                Comprehensive therapist training on VR exposure therapy protocols and platform usage.
              </p>
              <p className="text-sm text-gray-600">
                Includes CE/CME credits and certification
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">Updates & New Modules</h3>
              <p className="text-gray-700 mb-3">
                Automatic software updates and access to new treatment modules as they're released.
              </p>
              <p className="text-sm text-gray-600">
                4-6 new modules added annually
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">Clinical Support</h3>
              <p className="text-gray-700 mb-3">
                Access to our clinical team for consultation on complex cases and treatment planning.
              </p>
              <p className="text-sm text-gray-600">
                Monthly Q&A webinars included
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8 text-center">Insurance & Billing</h2>
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-3">Insurance Coverage</h3>
              <p className="text-gray-700 mb-3">
                VR exposure therapy sessions are reimbursable under standard psychotherapy CPT codes
                (90832, 90834, 90837) by most insurance providers.
              </p>
              <p className="text-gray-700">
                We provide billing support and documentation to help maximize reimbursement rates.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-3">VA & TRICARE</h3>
              <p className="text-gray-700">
                TherapyVerse is approved for use within VA healthcare system and accepted by TRICARE
                for military families.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-3">Patient Pay Options</h3>
              <p className="text-gray-700">
                Typical patient session fees range from $100-$200 depending on location and insurance
                coverage, comparable to traditional therapy sessions.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2">Is there a contract or can I cancel anytime?</h3>
              <p className="text-gray-700">
                Month-to-month subscriptions with no long-term contract. Cancel anytime with 30 days
                notice. Annual subscriptions available with 15% discount.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2">What if I need more than 5 therapist licenses?</h3>
              <p className="text-gray-700">
                Additional licenses can be added to Group Practice plan for $150/month each, or
                contact us for Enterprise pricing.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-lg mb-2">Do you offer a free trial?</h3>
              <p className="text-gray-700">
                Yes! We offer a 14-day free trial with full access to all features. No credit card
                required to start.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Start your free 14-day trial or schedule a demo
          </p>
          <div className="flex gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
              Start Free Trial
            </button>
            <Link
              to="/contact"
              className="border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Schedule Demo
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
