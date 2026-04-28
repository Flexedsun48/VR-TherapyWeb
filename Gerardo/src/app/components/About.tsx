import { Link } from "react-router";
import { Target, Award, Globe, Heart } from "lucide-react";

export function About() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">About TherapyVerse</h1>
          <p className="text-xl text-blue-100">
            Pioneering the future of mental health treatment through immersive technology
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Our Story</h2>
          <div className="space-y-4 text-lg text-gray-700">
            <p>
              Founded in 2019 by a team of clinical psychologists and VR engineers, TherapyVerse was
              born from a simple observation: traditional exposure therapy works, but accessibility
              and patient comfort remain significant barriers to treatment.
            </p>
            <p>
              We saw an opportunity to leverage virtual reality technology to create safe, controlled
              therapeutic environments that could be accessed anywhere, anytime. What started as a
              research project at Stanford University has grown into a comprehensive platform serving
              over 500 mental health clinics worldwide.
            </p>
            <p>
              Today, TherapyVerse is the leading provider of VR-based exposure therapy solutions,
              with FDA clearance and CE marking for our medical device software. Our platform has
              helped over 50,000 patients overcome their fears and reclaim their lives.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">Our Mission & Values</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Target className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Our Mission</h3>
              <p className="text-gray-600">
                Make evidence-based mental health treatment accessible, effective, and comfortable for everyone who needs it.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Excellence</h3>
              <p className="text-gray-600">
                We maintain the highest standards in clinical efficacy, user experience, and patient safety.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Globe className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Accessibility</h3>
              <p className="text-gray-600">
                We believe everyone deserves access to quality mental health care, regardless of location or circumstance.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Compassion</h3>
              <p className="text-gray-600">
                Every feature we build is guided by empathy for patients facing their deepest fears.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">By The Numbers</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl text-blue-600 mb-2">50,000+</div>
              <div className="text-gray-600">Patients Treated</div>
            </div>
            <div>
              <div className="text-5xl text-purple-600 mb-2">500+</div>
              <div className="text-gray-600">Partner Clinics</div>
            </div>
            <div>
              <div className="text-5xl text-indigo-600 mb-2">85%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
            <div>
              <div className="text-5xl text-blue-600 mb-2">40+</div>
              <div className="text-gray-600">Countries</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Meet Our Team</h2>
          <p className="text-xl mb-8 text-blue-100">
            Learn more about the experts behind TherapyVerse
          </p>
          <Link
            to="/team"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            View Team
          </Link>
        </div>
      </section>
    </div>
  );
}
