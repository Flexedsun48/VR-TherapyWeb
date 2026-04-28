import { Link } from "react-router";
import { Users, Briefcase, MessageSquare } from "lucide-react";

export function ServiceAnxiety() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link to="/services" className="text-blue-100 hover:text-white">
              ← Back to Services
            </Link>
          </div>
          <h1 className="text-5xl mb-4">Anxiety Disorder Treatment</h1>
          <p className="text-xl text-blue-100">
            VR exposure therapy for social anxiety, performance anxiety, and generalized anxiety
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Anxiety disorders affect over 40 million adults in the United States alone. While
            medication can help manage symptoms, exposure therapy remains one of the most effective
            long-term treatments for anxiety disorders.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            TherapyVerse's anxiety treatment programs use virtual reality to create safe,
            controllable environments where patients can practice confronting anxiety-provoking
            situations with therapist guidance.
          </p>
          <p className="text-lg text-gray-700">
            Our VR modules allow for gradual, systematic exposure to feared situations, helping
            patients build confidence and develop coping strategies in a risk-free setting.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">Treatment Modules</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link
              to="/services/anxiety-treatment/social"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-blue-600" size={24} />
              </div>
              <h3 className="text-2xl mb-3">Social Anxiety</h3>
              <p className="text-gray-600 mb-4">
                Practice social interactions, public speaking, and group situations in realistic
                virtual environments.
              </p>
              <div className="text-blue-600 font-semibold">
                View Details →
              </div>
            </Link>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Briefcase className="text-purple-600" size={24} />
              </div>
              <h3 className="text-2xl mb-3">Performance Anxiety</h3>
              <p className="text-gray-600">
                Virtual scenarios for presentations, job interviews, tests, and performance
                situations to build confidence.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-2xl mb-3">Generalized Anxiety</h3>
              <p className="text-gray-600">
                Exposure to various worry-inducing situations combined with relaxation techniques
                and cognitive restructuring.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Treatment Process</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl mb-2">Sessions 1-2: Assessment & Education</h3>
              <p className="text-gray-700">
                Comprehensive evaluation of anxiety triggers, symptoms, and patterns. Introduction to
                VR equipment and relaxation techniques.
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl mb-2">Sessions 3-8: Gradual Exposure</h3>
              <p className="text-gray-700">
                Systematic exposure to anxiety-provoking situations in VR, starting with low-intensity
                scenarios and gradually increasing difficulty based on your progress.
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl mb-2">Sessions 9-12: Advanced Practice</h3>
              <p className="text-gray-700">
                Complex multi-element scenarios that combine various anxiety triggers. Practice
                applying coping strategies in challenging situations.
              </p>
            </div>
            <div className="border-l-4 border-blue-600 pl-6">
              <h3 className="text-xl mb-2">Follow-Up Sessions</h3>
              <p className="text-gray-700">
                Periodic check-ins and refresher sessions to maintain progress and address any new
                challenges that arise.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Success Rates</h2>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <div className="grid md:grid-cols-3 gap-8 text-center mb-6">
              <div>
                <div className="text-4xl text-blue-600 mb-2">78%</div>
                <div className="text-gray-600">Significant symptom reduction</div>
              </div>
              <div>
                <div className="text-4xl text-purple-600 mb-2">12</div>
                <div className="text-gray-600">Average sessions needed</div>
              </div>
              <div>
                <div className="text-4xl text-indigo-600 mb-2">92%</div>
                <div className="text-gray-600">Patient satisfaction rate</div>
              </div>
            </div>
            <p className="text-gray-700 text-center">
              Based on a 2024 clinical study of 500 patients with anxiety disorders
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Start Your Treatment Journey</h2>
          <p className="text-xl mb-8 text-blue-100">
            Schedule a consultation to discuss how VR therapy can help with your anxiety
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors inline-block"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
