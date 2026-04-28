import { Link } from "react-router";
import { Mountain, Plane, Home, Bug } from "lucide-react";

export function ServicePhobia() {
  return (
    <div>
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link to="/services" className="text-purple-100 hover:text-white">
              ← Back to Services
            </Link>
          </div>
          <h1 className="text-5xl mb-4">Specific Phobia Treatment</h1>
          <p className="text-xl text-purple-100">
            Targeted VR exposure therapy for heights, flying, enclosed spaces, and more
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Specific phobias are intense, irrational fears of particular objects or situations.
            While avoidance may provide short-term relief, exposure therapy is the gold standard
            treatment for overcoming phobias.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            Virtual reality exposure therapy offers a breakthrough solution: patients can confront
            their fears in a completely safe, controlled environment. The therapist can adjust the
            intensity of the exposure in real-time, ensuring optimal therapeutic benefit while
            maintaining patient comfort.
          </p>
          <p className="text-lg text-gray-700">
            Our phobia treatment modules have achieved an 85% success rate in helping patients
            overcome their fears, with most patients completing treatment in just 6-10 sessions.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">Available Phobia Modules</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/services/phobia-treatment/heights"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Mountain className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl mb-2">Acrophobia</h3>
              <p className="text-gray-600 mb-2">Fear of Heights</p>
              <div className="text-purple-600 font-semibold text-sm">
                View Details →
              </div>
            </Link>

            <Link
              to="/services/phobia-treatment/flying"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Plane className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl mb-2">Aviophobia</h3>
              <p className="text-gray-600 mb-2">Fear of Flying</p>
              <div className="text-indigo-600 font-semibold text-sm">
                View Details →
              </div>
            </Link>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Home className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl mb-2">Claustrophobia</h3>
              <p className="text-gray-600">Fear of Enclosed Spaces</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Bug className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl mb-2">Entomophobia</h3>
              <p className="text-gray-600">Fear of Insects</p>
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Arachnophobia</h3>
              <p className="text-gray-600">Fear of Spiders</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Cynophobia</h3>
              <p className="text-gray-600">Fear of Dogs</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Driving Phobia</h3>
              <p className="text-gray-600">Fear of Driving</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Medical Phobias</h3>
              <p className="text-gray-600">Needles, Blood, Dentists</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Why VR Works for Phobias</h2>
          <div className="space-y-4 text-lg text-gray-700">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Complete Safety</h3>
              <p>
                Unlike real-world exposure, VR allows you to confront your fear with zero physical
                risk. You're always in control and can remove the headset at any time.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Precise Control</h3>
              <p>
                Your therapist can adjust the intensity of exposure in real-time, ensuring you're
                challenged enough to make progress but not overwhelmed.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Realistic Immersion</h3>
              <p>
                High-fidelity VR environments trigger the same psychological and physiological
                responses as real-world situations, making the exposure therapeutically effective.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Repeatable Practice</h3>
              <p>
                You can practice confronting your fear as many times as needed, in various scenarios,
                without logistical challenges or additional costs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Treatment Timeline</h2>
          <div className="space-y-4">
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl">
                1-2
              </div>
              <div className="flex-1 bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg mb-1">Initial Sessions</h3>
                <p className="text-gray-600">
                  Assessment, education about phobias, and introduction to VR equipment
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl">
                3-6
              </div>
              <div className="flex-1 bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg mb-1">Core Treatment</h3>
                <p className="text-gray-600">
                  Gradual VR exposure with increasing intensity and complexity
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-16 h-16 bg-purple-600 text-white rounded-full flex items-center justify-center text-xl">
                7-10
              </div>
              <div className="flex-1 bg-white p-4 rounded-lg shadow">
                <h3 className="text-lg mb-1">Real-World Practice</h3>
                <p className="text-gray-600">
                  Combining VR sessions with gradual real-world exposure exercises
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Ready to Overcome Your Phobia?</h2>
          <p className="text-xl mb-8 text-purple-100">
            Take the first step towards freedom from fear
          </p>
          <Link
            to="/contact"
            className="bg-white text-purple-600 px-8 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors inline-block"
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
