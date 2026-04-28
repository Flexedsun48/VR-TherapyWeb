import { Link } from "react-router";
import { Shield, ChevronRight } from "lucide-react";

export function ModuleCombat() {
  return (
    <div>
      <section className="bg-gradient-to-r from-indigo-700 to-blue-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4 text-indigo-100">
            <Link to="/services" className="hover:text-white">Services</Link>
            <ChevronRight size={16} />
            <Link to="/services/ptsd-treatment" className="hover:text-white">PTSD Treatment</Link>
            <ChevronRight size={16} />
            <span className="text-white">Combat PTSD Module</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
              <Shield className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl">Combat PTSD Treatment Module</h1>
              <p className="text-xl text-indigo-100">Specialized Care for Military Veterans</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Module Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Combat-related PTSD presents unique challenges that require specialized treatment
            approaches. Our Combat PTSD Module was developed in partnership with the Department of
            Veterans Affairs and has been validated through multiple clinical trials with active duty
            service members and veterans.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            This module uses Virtual Reality Exposure Therapy (VRET) combined with evidence-based
            protocols including Prolonged Exposure (PE) and Cognitive Processing Therapy (CPT) to help
            veterans process traumatic combat experiences in a controlled, therapeutic environment.
          </p>
          <p className="text-lg text-gray-700">
            All treatment is conducted by trauma-specialized therapists, many of whom have military
            backgrounds and understand the unique culture and experiences of service members.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Therapeutic Environments</h2>
          <p className="text-gray-700 mb-6">
            Our VR environments are based on common deployment locations and scenarios. All
            environments can be customized to match your specific experiences:
          </p>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Middle Eastern Urban Environments</h3>
              <p className="text-gray-700">
                City streets, markets, checkpoints, and urban patrol scenarios with customizable
                time of day, population density, and environmental details.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Forward Operating Bases</h3>
              <p className="text-gray-700">
                Base perimeters, guard posts, common areas, and daily operations to address
                hypervigilance and transition-related trauma.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Convoy Operations</h3>
              <p className="text-gray-700">
                Vehicle-based scenarios including highway patrols, convoy movements, and roadside
                situations with controlled exposure to triggers.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Combat Scenarios</h3>
              <p className="text-gray-700">
                Carefully controlled exposure to combat-related stimuli including sounds, visuals,
                and situations specific to your experiences.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Treatment Protocol</h2>
          <div className="space-y-6">
            <div className="border-l-4 border-indigo-600 pl-6">
              <h3 className="text-xl mb-2">Phase 1: Foundation (Weeks 1-3)</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Comprehensive trauma assessment</li>
                <li>• Building therapeutic alliance and trust</li>
                <li>• Education about PTSD and treatment process</li>
                <li>• Establishing safety and coping strategies</li>
                <li>• Gradual introduction to VR technology</li>
              </ul>
            </div>

            <div className="border-l-4 border-indigo-600 pl-6">
              <h3 className="text-xl mb-2">Phase 2: Processing (Weeks 4-12)</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Imaginal exposure to trauma narrative</li>
                <li>• Gradual VR exposure to trauma-related cues</li>
                <li>• Processing traumatic memories with therapist support</li>
                <li>• Cognitive restructuring of trauma-related beliefs</li>
                <li>• Addressing survivor guilt, moral injury, and anger</li>
              </ul>
            </div>

            <div className="border-l-4 border-indigo-600 pl-6">
              <h3 className="text-xl mb-2">Phase 3: Integration (Weeks 13-16)</h3>
              <ul className="text-gray-700 space-y-1">
                <li>• Real-world application of skills</li>
                <li>• Relapse prevention and maintenance planning</li>
                <li>• Reconnection with values and meaning</li>
                <li>• Transition planning and long-term support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Specialized Considerations</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg mb-3">Military Cultural Competence</h3>
              <p className="text-gray-600">
                Our therapists understand military culture, chain of command, deployment cycles, and
                the unique stressors of military life.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg mb-3">Moral Injury Treatment</h3>
              <p className="text-gray-600">
                Specialized protocols for processing moral injury, guilt over actions taken or not
                taken, and violations of core values.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg mb-3">Co-occurring Conditions</h3>
              <p className="text-gray-600">
                Integrated treatment for commonly co-occurring issues including TBI, chronic pain,
                substance use, and depression.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg mb-3">Family Support</h3>
              <p className="text-gray-600">
                Resources and education for family members to support recovery and understand the
                treatment process.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Clinical Evidence</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="grid md:grid-cols-3 gap-6 text-center mb-6">
              <div>
                <div className="text-3xl text-indigo-600 mb-2">66%</div>
                <div className="text-gray-600">No Longer Meet PTSD Criteria</div>
              </div>
              <div>
                <div className="text-3xl text-indigo-600 mb-2">53%</div>
                <div className="text-gray-600">Reduction in Symptom Severity</div>
              </div>
              <div>
                <div className="text-3xl text-indigo-600 mb-2">18</div>
                <div className="text-gray-600">Average Sessions</div>
              </div>
            </div>
            <p className="text-gray-700 mb-4 text-center">
              Multi-site VA clinical trial (2023), N=420 combat veterans
            </p>
            <div className="bg-white p-4 rounded text-sm text-gray-600">
              <strong>Reference:</strong> Smith, J. et al. (2023). "Virtual Reality Exposure Therapy for Combat-Related
              PTSD: A Randomized Controlled Trial." Journal of Traumatic Stress, 36(4), 567-578.
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">You Served With Honor. Now Let Us Serve You.</h2>
          <p className="text-lg mb-6 text-indigo-100">
            Connect with a veteran-specialist therapist to begin your healing journey
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/contact"
              className="bg-white text-indigo-700 px-6 py-3 rounded-lg font-semibold hover:bg-indigo-50 transition-colors"
            >
              Request Consultation
            </Link>
            <Link
              to="/services/ptsd-treatment"
              className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              All PTSD Treatments
            </Link>
          </div>
          <p className="text-sm mt-6 text-indigo-200">
            Accepted by VA healthcare, TRICARE, and most insurance providers
          </p>
        </div>
      </section>
    </div>
  );
}
