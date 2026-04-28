import { Cpu, Eye, Activity, Lock, Zap, Cloud } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Technology() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Our Technology</h1>
          <p className="text-xl text-blue-100">
            Cutting-edge VR and AI systems designed specifically for therapeutic applications
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-4xl mb-6">Advanced VR Platform</h2>
              <p className="text-lg text-gray-700 mb-4">
                TherapyVerse runs on a proprietary VR platform built from the ground up for clinical
                use. Unlike consumer VR applications, our system prioritizes precision, reliability,
                and therapeutic effectiveness.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our platform supports all major VR headsets including Meta Quest 3, HTC Vive Pro,
                and PlayStation VR2, ensuring broad accessibility for clinics and patients.
              </p>
              <p className="text-lg text-gray-700">
                Each therapeutic environment is rendered at 90+ FPS with ultra-low latency to prevent
                motion sickness and maximize immersion.
              </p>
            </div>
            <div>
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1760629863094-5b1e8d1aae74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGZ1dHVyaXN0aWN8ZW58MXx8fHwxNzc3NDA1NTcwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Advanced VR technology"
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">Core Technologies</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Cpu className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">AI-Powered Adaptation</h3>
              <p className="text-gray-600">
                Machine learning algorithms automatically adjust scenario difficulty based on patient
                responses, heart rate, and stress markers to optimize therapeutic progression.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Eye className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Eye Tracking</h3>
              <p className="text-gray-600">
                Precision eye tracking monitors gaze patterns and pupil dilation to measure anxiety
                levels and avoidance behaviors in real-time.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Activity className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Biometric Integration</h3>
              <p className="text-gray-600">
                Compatible with heart rate monitors, GSR sensors, and other biometric devices to
                track physiological stress responses during exposure.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Lock className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">HIPAA Compliance</h3>
              <p className="text-gray-600">
                Enterprise-grade security with end-to-end encryption, ensuring all patient data
                remains private and meets healthcare regulatory requirements.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Zap className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Real-Time Rendering</h3>
              <p className="text-gray-600">
                Photorealistic environments rendered in real-time using advanced graphics techniques
                for maximum immersion and presence.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Cloud className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Cloud Analytics</h3>
              <p className="text-gray-600">
                Comprehensive cloud-based analytics dashboard for therapists to track patient
                progress, generate reports, and refine treatment plans.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Scenario Creation Engine</h2>
          <p className="text-lg text-gray-700 mb-6">
            Our proprietary Scenario Creation Engine allows therapists to customize existing
            environments or build entirely new therapeutic scenarios without programming knowledge.
          </p>
          <div className="bg-gray-50 p-8 rounded-lg">
            <h3 className="text-2xl mb-4">Key Features:</h3>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">•</span>
                <span>Drag-and-drop interface for adding objects, sounds, and interactive elements</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">•</span>
                <span>Adjustable difficulty levels with automatic progression tracking</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">•</span>
                <span>Library of over 500 pre-built therapeutic scenarios across all treatment areas</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">•</span>
                <span>Custom trigger events based on patient behavior or biometric thresholds</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-blue-600 mt-1">•</span>
                <span>Multi-sensory support including spatial audio, haptic feedback, and environmental effects</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Technical Specifications</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl mb-4">Hardware Requirements</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• VR Headset: Meta Quest 2/3, Vive Pro, PSVR2</li>
                <li>• Processor: Intel i5-9600K or equivalent</li>
                <li>• Graphics: NVIDIA GTX 1660 or higher</li>
                <li>• RAM: 16GB minimum</li>
                <li>• Storage: 50GB SSD space</li>
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg">
              <h3 className="text-xl mb-4">Software Features</h3>
              <ul className="space-y-2 text-gray-700">
                <li>• Real-time session recording and playback</li>
                <li>• Multi-user support for group therapy</li>
                <li>• Integration with EHR systems</li>
                <li>• Automated progress reporting</li>
                <li>• Remote monitoring capabilities</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
