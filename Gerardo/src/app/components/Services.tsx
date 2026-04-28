import { Link } from "react-router";
import { Brain, Users, Heart, CheckCircle } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Services() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Our Services</h1>
          <p className="text-xl text-blue-100">
            Comprehensive VR exposure therapy solutions for anxiety, phobias, and PTSD
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Evidence-Based Treatment Programs</h2>
            <p className="text-xl text-gray-600">
              Each program is backed by clinical research and designed by licensed therapists
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            <Link
              to="/services/anxiety-treatment"
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-blue-600"
            >
              <div className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                  <Brain className="text-blue-600" size={32} />
                </div>
                <h3 className="text-2xl mb-3">Anxiety Disorders</h3>
                <p className="text-gray-600 mb-6">
                  Specialized modules for social anxiety, performance anxiety, and generalized anxiety
                  disorder using gradual exposure techniques.
                </p>
                <div className="text-blue-600 font-semibold">
                  Learn More →
                </div>
              </div>
            </Link>

            <Link
              to="/services/phobia-treatment"
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-purple-600"
            >
              <div className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="text-purple-600" size={32} />
                </div>
                <h3 className="text-2xl mb-3">Specific Phobias</h3>
                <p className="text-gray-600 mb-6">
                  Target treatment for common phobias including heights, flying, enclosed spaces,
                  animals, and more in safe virtual environments.
                </p>
                <div className="text-purple-600 font-semibold">
                  Learn More →
                </div>
              </div>
            </Link>

            <Link
              to="/services/ptsd-treatment"
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow border-t-4 border-indigo-600"
            >
              <div className="p-8">
                <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mb-4">
                  <Heart className="text-indigo-600" size={32} />
                </div>
                <h3 className="text-2xl mb-3">PTSD Treatment</h3>
                <p className="text-gray-600 mb-6">
                  Evidence-based protocols for combat veterans, trauma survivors, and first
                  responders using controlled exposure therapy.
                </p>
                <div className="text-indigo-600 font-semibold">
                  Learn More →
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6">How VR Exposure Therapy Works</h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      1
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Initial Assessment</h3>
                    <p className="text-gray-600">
                      Your therapist conducts a comprehensive evaluation to understand your specific
                      fears, triggers, and treatment goals.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      2
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Customized Treatment Plan</h3>
                    <p className="text-gray-600">
                      We create a personalized exposure hierarchy, starting with low-stress scenarios
                      and gradually increasing difficulty.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      3
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Guided VR Sessions</h3>
                    <p className="text-gray-600">
                      During VR exposure, your therapist monitors your responses and provides
                      real-time support and coping strategies.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold">
                      4
                    </div>
                  </div>
                  <div>
                    <h3 className="text-xl mb-2">Progress Tracking</h3>
                    <p className="text-gray-600">
                      Advanced analytics measure your physiological and behavioral responses to track
                      improvement and adjust treatment as needed.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1698050683094-b7e0e57ea903?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjB0aGVyYXB5fGVufDF8fHx8MTc3NzQwNTU2OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="VR therapy session"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6 text-center">Benefits of VR Exposure Therapy</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg mb-1">Safe & Controlled</h3>
                <p className="text-gray-600">
                  Face fears in a risk-free virtual environment with complete therapist oversight
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg mb-1">Highly Effective</h3>
                <p className="text-gray-600">
                  85% success rate in treating phobias, comparable to real-world exposure
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg mb-1">Convenient Access</h3>
                <p className="text-gray-600">
                  No need to travel to specific locations or wait for certain conditions
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg mb-1">Customizable Intensity</h3>
                <p className="text-gray-600">
                  Precisely adjust exposure levels to match patient comfort and progress
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg mb-1">Real-Time Monitoring</h3>
                <p className="text-gray-600">
                  Track heart rate, stress levels, and behavioral responses during sessions
                </p>
              </div>
            </div>
            <div className="flex gap-3">
              <CheckCircle className="text-green-600 flex-shrink-0" size={24} />
              <div>
                <h3 className="text-lg mb-1">Cost Effective</h3>
                <p className="text-gray-600">
                  Reduces treatment time and associated costs compared to traditional methods
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us to learn which treatment program is right for you or your practice
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
