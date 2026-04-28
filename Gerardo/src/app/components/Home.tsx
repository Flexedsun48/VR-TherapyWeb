import { Link } from "react-router";
import { ArrowRight, Brain, Shield, BarChart3, Users } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Home() {
  return (
    <div>
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl mb-6">Transform Mental Health Treatment with Virtual Reality</h1>
              <p className="text-xl mb-8 text-blue-100">
                TherapyVerse delivers evidence-based exposure therapy through immersive VR experiences,
                helping patients overcome anxiety, phobias, and PTSD in a safe, controlled environment.
              </p>
              <div className="flex gap-4">
                <Link
                  to="/services"
                  className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
                >
                  Explore Services <ArrowRight size={20} />
                </Link>
                <Link
                  to="/contact"
                  className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                >
                  Schedule Demo
                </Link>
              </div>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1764314359427-6e685ce5b719?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjB0aGVyYXB5fGVufDF8fHx8MTc3NzQwNTU2OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="VR therapy session"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Why Choose TherapyVerse?</h2>
            <p className="text-xl text-gray-600">
              Cutting-edge technology meets evidence-based therapeutic practices
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Clinically Proven</h3>
              <p className="text-gray-600">
                Backed by peer-reviewed research showing 85% success rates in treating phobias
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Safe Environment</h3>
              <p className="text-gray-600">
                Gradual exposure in a controlled setting with real-time therapist guidance
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Track Progress</h3>
              <p className="text-gray-600">
                Advanced analytics monitor patient responses and adaptation in real-time
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Expert Support</h3>
              <p className="text-gray-600">
                Licensed therapists specialized in exposure therapy guide every session
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Our Treatment Programs</h2>
            <p className="text-xl text-gray-600">
              Specialized VR therapy modules for various mental health conditions
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Link
              to="/services/anxiety-treatment"
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1594561177665-052b6b4b781a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBtZWRpdGF0aW5nJTIwY2FsbSUyMHBlYWNlZnVsfGVufDF8fHx8MTc3NzQwNTU3MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Anxiety treatment"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl mb-2">Anxiety Disorders</h3>
                <p className="text-gray-600 mb-4">
                  Immersive scenarios for social anxiety, performance anxiety, and generalized anxiety disorder
                </p>
                <span className="text-blue-600 font-semibold inline-flex items-center gap-1">
                  Learn More <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            <Link
              to="/services/phobia-treatment"
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1605647540924-852290f6b0d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjB0aGVyYXB5fGVufDF8fHx8MTc3NzQwNTU2OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Phobia treatment"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl mb-2">Specific Phobias</h3>
                <p className="text-gray-600 mb-4">
                  Targeted treatment for heights, flying, enclosed spaces, animals, and more
                </p>
                <span className="text-blue-600 font-semibold inline-flex items-center gap-1">
                  Learn More <ArrowRight size={16} />
                </span>
              </div>
            </Link>

            <Link
              to="/services/ptsd-treatment"
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1674049406107-f5c1e8258d4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHx2aXJ0dWFsJTIwcmVhbGl0eSUyMGhlYWRzZXQlMjB0aGVyYXB5fGVufDF8fHx8MTc3NzQwNTU2OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="PTSD treatment"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl mb-2">PTSD</h3>
                <p className="text-gray-600 mb-4">
                  Evidence-based protocols for combat veterans, trauma survivors, and first responders
                </p>
                <span className="text-blue-600 font-semibold inline-flex items-center gap-1">
                  Learn More <ArrowRight size={16} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Ready to Transform Your Practice?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Join over 500 clinics worldwide using TherapyVerse to deliver better patient outcomes
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}
