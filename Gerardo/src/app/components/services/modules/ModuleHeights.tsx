import { Link } from "react-router";
import { Mountain, ChevronRight } from "lucide-react";

export function ModuleHeights() {
  return (
    <div>
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4 text-purple-100">
            <Link to="/services" className="hover:text-white">Services</Link>
            <ChevronRight size={16} />
            <Link to="/services/phobia-treatment" className="hover:text-white">Phobia Treatment</Link>
            <ChevronRight size={16} />
            <span className="text-white">Heights Module</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
              <Mountain className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl">Acrophobia Treatment Module</h1>
              <p className="text-xl text-purple-100">Fear of Heights</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Module Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Fear of heights (acrophobia) is one of the most common phobias, affecting approximately
            5% of the population. This phobia can significantly limit daily activities and cause
            distress in situations like crossing bridges, looking out windows in tall buildings, or
            standing on balconies.
          </p>
          <p className="text-lg text-gray-700">
            Our Heights Treatment Module uses gradual VR exposure to help you build tolerance and
            confidence at various heights, starting from minimal elevation and progressively working
            up to more challenging scenarios.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Virtual Environments</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Level 1: Ground Floor</h3>
              <p className="text-gray-700 mb-2">Looking up at tall buildings from street level</p>
              <div className="text-sm text-gray-600">Typical anxiety level: Low</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Level 2: Low Elevation</h3>
              <p className="text-gray-700 mb-2">Second floor balcony, short ladder, low observation deck</p>
              <div className="text-sm text-gray-600">Typical anxiety level: Mild</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Level 3: Moderate Heights</h3>
              <p className="text-gray-700 mb-2">Fifth floor window, pedestrian bridge, hotel balcony</p>
              <div className="text-sm text-gray-600">Typical anxiety level: Moderate</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Level 4: Significant Heights</h3>
              <p className="text-gray-700 mb-2">Tenth floor rooftop, suspension bridge, ski lift</p>
              <div className="text-sm text-gray-600">Typical anxiety level: High</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Level 5: Extreme Heights</h3>
              <p className="text-gray-700 mb-2">Skyscraper observation deck, mountain overlook, glass floor platform</p>
              <div className="text-sm text-gray-600">Typical anxiety level: Very High</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Treatment Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Customizable Scenarios</h3>
              <p className="text-gray-600">
                Choose from urban, natural, or indoor environments. Adjust weather, time of day, and
                surrounding activity level.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Safety Features</h3>
              <p className="text-gray-600">
                Virtual railings can be added or removed. Ground visibility can be adjusted to control
                exposure intensity.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Interactive Elements</h3>
              <p className="text-gray-600">
                Practice activities like walking, looking over edges, or throwing objects to build
                confidence.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Biometric Tracking</h3>
              <p className="text-gray-600">
                Monitor heart rate and anxiety levels in real-time to optimize exposure intensity.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Typical Treatment Duration</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl text-purple-600 mb-2">6-8</div>
                <div className="text-gray-600">Sessions</div>
              </div>
              <div>
                <div className="text-3xl text-purple-600 mb-2">89%</div>
                <div className="text-gray-600">Success Rate</div>
              </div>
              <div>
                <div className="text-3xl text-purple-600 mb-2">45 min</div>
                <div className="text-gray-600">Per Session</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Ready to Overcome Your Fear of Heights?</h2>
          <p className="text-lg mb-6 text-purple-100">
            Start your treatment journey with the Heights Module
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-purple-50 transition-colors"
            >
              Schedule Session
            </Link>
            <Link
              to="/services/phobia-treatment"
              className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              View All Phobia Treatments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
