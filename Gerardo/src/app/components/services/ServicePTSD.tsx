import { Link } from "react-router";
import { Shield, Heart, Users, Award } from "lucide-react";

export function ServicePTSD() {
  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4">
            <Link to="/services" className="text-indigo-100 hover:text-white">
              ← Back to Services
            </Link>
          </div>
          <h1 className="text-5xl mb-4">PTSD Treatment</h1>
          <p className="text-xl text-indigo-100">
            Evidence-based VR therapy for combat veterans, trauma survivors, and first responders
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Post-Traumatic Stress Disorder (PTSD) affects millions of people who have experienced
            traumatic events. Traditional talk therapy can be helpful, but prolonged exposure therapy
            has been shown to be one of the most effective treatments for PTSD.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            TherapyVerse's VR-based exposure therapy for PTSD allows patients to process traumatic
            memories in a controlled, safe environment with expert therapist guidance. Our protocols
            are based on established treatments like Prolonged Exposure (PE) and Cognitive Processing
            Therapy (CPT), enhanced with the precision and safety of virtual reality.
          </p>
          <p className="text-lg text-gray-700">
            Our PTSD treatment has been validated through multiple clinical trials and is used by
            VA hospitals, military treatment facilities, and trauma centers worldwide.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-12 text-center">Specialized Treatment Modules</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/services/ptsd-treatment/combat"
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Combat PTSD</h3>
              <p className="text-gray-600 mb-4">
                Specialized protocol for military veterans and active duty personnel
              </p>
              <div className="text-indigo-600 font-semibold">
                View Details →
              </div>
            </Link>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Heart className="text-blue-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Assault Survivors</h3>
              <p className="text-gray-600">
                Trauma-informed care for survivors of physical or sexual assault
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-purple-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">First Responders</h3>
              <p className="text-gray-600">
                Treatment for police, firefighters, paramedics, and emergency personnel
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="text-indigo-600" size={24} />
              </div>
              <h3 className="text-xl mb-3">Accident Trauma</h3>
              <p className="text-gray-600">
                Recovery from motor vehicle accidents and other traumatic incidents
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Our PTSD Treatment Approach</h2>
          <div className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl mb-3">Trauma-Informed Care</h3>
              <p className="text-gray-700">
                Every aspect of our treatment is designed with an understanding of trauma and its
                effects. We prioritize patient safety, choice, and empowerment throughout the
                therapeutic process.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl mb-3">Gradual Exposure</h3>
              <p className="text-gray-700">
                We never rush the process. Treatment begins with psychoeducation and coping skills,
                then progresses to gradual, carefully controlled exposure to trauma-related cues in
                virtual environments.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl mb-3">Cognitive Processing</h3>
              <p className="text-gray-700">
                VR exposure is combined with cognitive therapy techniques to help you process the
                traumatic experience, challenge unhelpful thoughts, and develop healthier perspectives.
              </p>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl mb-3">Skills Building</h3>
              <p className="text-gray-700">
                We teach evidence-based coping strategies including grounding techniques, emotional
                regulation skills, and stress management tools you can use in daily life.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Treatment Phases</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-indigo-600 pl-6">
              <h3 className="text-xl mb-2">Phase 1: Preparation (Sessions 1-4)</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Comprehensive trauma assessment</li>
                <li>• Psychoeducation about PTSD and treatment</li>
                <li>• Building emotional regulation skills</li>
                <li>• Introduction to VR equipment in safe scenarios</li>
              </ul>
            </div>

            <div className="border-l-4 border-indigo-600 pl-6">
              <h3 className="text-xl mb-2">Phase 2: Processing (Sessions 5-12)</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Gradual VR exposure to trauma-related environments</li>
                <li>• Processing traumatic memories with therapist support</li>
                <li>• Cognitive restructuring of trauma-related beliefs</li>
                <li>• Progressive desensitization to triggers</li>
              </ul>
            </div>

            <div className="border-l-4 border-indigo-600 pl-6">
              <h3 className="text-xl mb-2">Phase 3: Integration (Sessions 13-16)</h3>
              <ul className="text-gray-700 space-y-2">
                <li>• Applying skills to real-world situations</li>
                <li>• Relapse prevention planning</li>
                <li>• Building meaning and post-traumatic growth</li>
                <li>• Developing long-term wellness strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6 text-center">Clinical Outcomes</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="grid md:grid-cols-3 gap-8 text-center mb-6">
              <div>
                <div className="text-4xl text-indigo-600 mb-2">73%</div>
                <div className="text-gray-600">No longer meet PTSD criteria after treatment</div>
              </div>
              <div>
                <div className="text-4xl text-blue-600 mb-2">61%</div>
                <div className="text-gray-600">Reduction in symptom severity</div>
              </div>
              <div>
                <div className="text-4xl text-purple-600 mb-2">16</div>
                <div className="text-gray-600">Average sessions to completion</div>
              </div>
            </div>
            <p className="text-gray-700 text-center">
              Based on VA-sponsored clinical trials with 800+ participants (2023-2025)
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Begin Your Healing Journey</h2>
          <p className="text-xl mb-8 text-indigo-100">
            Connect with a trauma-specialized therapist to discuss PTSD treatment options
          </p>
          <Link
            to="/contact"
            className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors inline-block"
          >
            Schedule Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
