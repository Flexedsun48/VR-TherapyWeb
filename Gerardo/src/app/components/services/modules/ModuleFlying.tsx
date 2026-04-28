import { Link } from "react-router";
import { Plane, ChevronRight } from "lucide-react";

export function ModuleFlying() {
  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4 text-indigo-100">
            <Link to="/services" className="hover:text-white">Services</Link>
            <ChevronRight size={16} />
            <Link to="/services/phobia-treatment" className="hover:text-white">Phobia Treatment</Link>
            <ChevronRight size={16} />
            <span className="text-white">Flying Module</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
              <Plane className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl">Aviophobia Treatment Module</h1>
              <p className="text-xl text-indigo-100">Fear of Flying</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Module Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Fear of flying affects millions of people worldwide and can severely limit personal and
            professional opportunities. Whether stemming from fear of heights, fear of enclosed spaces,
            lack of control, or concerns about plane crashes, aviophobia can feel overwhelming.
          </p>
          <p className="text-lg text-gray-700">
            Our Flying Module provides comprehensive exposure to all aspects of air travel, from
            booking tickets to landing, allowing you to confront and overcome your fears in a
            completely safe virtual environment.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Complete Flight Experience</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Stage 1: Pre-Flight</h3>
              <p className="text-gray-700">
                Virtual airport navigation, checking in, going through security, waiting at the gate.
                Build comfort with the pre-flight process.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Stage 2: Boarding</h3>
              <p className="text-gray-700">
                Walking down the jet bridge, entering the aircraft, finding your seat, stowing luggage.
                Practice the transition into the plane environment.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Stage 3: Taxiing & Takeoff</h3>
              <p className="text-gray-700">
                Safety briefing, taxiing to runway, acceleration, and liftoff. Experience the sounds
                and sensations of takeoff with adjustable intensity.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Stage 4: In-Flight</h3>
              <p className="text-gray-700">
                Cruising at altitude, normal flight sounds, practicing comfort strategies during
                various flight conditions including turbulence.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Stage 5: Landing & Arrival</h3>
              <p className="text-gray-700">
                Descent, approach, touchdown, taxiing to gate, and deplaning. Complete the full flight
                cycle to build end-to-end confidence.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Customizable Flight Conditions</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-xl mb-3">Aircraft Types</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Small regional jets</li>
                <li>• Medium narrow-body aircraft</li>
                <li>• Large wide-body aircraft</li>
                <li>• Window or aisle seat views</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl mb-3">Weather & Conditions</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Clear, calm conditions</li>
                <li>• Light turbulence</li>
                <li>• Moderate turbulence</li>
                <li>• Night flights</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl mb-3">Flight Duration</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Short domestic (1-2 hours)</li>
                <li>• Medium distance (3-5 hours)</li>
                <li>• Long international (6+ hours)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl mb-3">Environmental Factors</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Cabin noise levels</li>
                <li>• Passenger density</li>
                <li>• Crew interactions</li>
                <li>• Announcement frequency</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Integrated Education</h2>
          <p className="text-lg text-gray-700 mb-6">
            Understanding how planes work and what to expect can significantly reduce flight anxiety.
            Our module includes:
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Flight Mechanics Education</h4>
              <p className="text-gray-600">Learn how planes stay in the air and why turbulence is normal</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Safety Statistics</h4>
              <p className="text-gray-600">Evidence-based information about aviation safety</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Sound Identification</h4>
              <p className="text-gray-600">Recognize and understand normal aircraft sounds</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold mb-2">Coping Strategies</h4>
              <p className="text-gray-600">Breathing exercises, mindfulness, and distraction techniques</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Success Metrics</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="grid md:grid-cols-3 gap-6 text-center mb-6">
              <div>
                <div className="text-3xl text-indigo-600 mb-2">8-12</div>
                <div className="text-gray-600">Average Sessions</div>
              </div>
              <div>
                <div className="text-3xl text-indigo-600 mb-2">82%</div>
                <div className="text-gray-600">Successfully Fly After Treatment</div>
              </div>
              <div>
                <div className="text-3xl text-indigo-600 mb-2">91%</div>
                <div className="text-gray-600">Reduced Anxiety Levels</div>
              </div>
            </div>
            <p className="text-gray-700 text-center">
              Based on 2,500+ patients treated between 2021-2025
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Take the First Step Toward Confident Flying</h2>
          <p className="text-lg mb-6 text-indigo-100">
            Don't let fear of flying limit your life opportunities
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/services/phobia-treatment"
              className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Back to Phobia Treatments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
