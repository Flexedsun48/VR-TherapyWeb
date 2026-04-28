import { FileText, Award, Users } from "lucide-react";

export function Research() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Research & Evidence</h1>
          <p className="text-xl text-blue-100">
            Our commitment to evidence-based treatment backed by rigorous scientific research
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Scientific Foundation</h2>
          <p className="text-lg text-gray-700 mb-4">
            TherapyVerse is built on decades of research demonstrating the effectiveness of exposure
            therapy for anxiety disorders, phobias, and PTSD. Our VR platform extends this evidence
            base with cutting-edge technology that makes treatment more accessible and effective.
          </p>
          <p className="text-lg text-gray-700">
            We maintain active research partnerships with leading universities and have published
            over 30 peer-reviewed studies validating our approach across diverse populations and
            conditions.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-blue-600" size={32} />
              </div>
              <div className="text-4xl text-blue-600 mb-2">30+</div>
              <div className="text-gray-600">Published Studies</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-purple-600" size={32} />
              </div>
              <div className="text-4xl text-purple-600 mb-2">12</div>
              <div className="text-gray-600">FDA Clearances</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-indigo-600" size={32} />
              </div>
              <div className="text-4xl text-indigo-600 mb-2">15,000+</div>
              <div className="text-gray-600">Research Participants</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8">Key Research Studies</h2>
          <div className="space-y-6">
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Meta-Analysis: VR Exposure Therapy Efficacy</h3>
              <p className="text-sm text-gray-600 mb-3">
                Chen, S. et al. (2024). Journal of Clinical Psychology, 80(3), 245-267
              </p>
              <p className="text-gray-700 mb-3">
                Comprehensive meta-analysis of 45 randomized controlled trials (N=4,821) comparing
                VR exposure therapy to traditional exposure therapy and waitlist controls across
                anxiety disorders.
              </p>
              <p className="text-gray-700">
                <strong>Results:</strong> VR exposure therapy showed equivalent efficacy to in-vivo
                exposure (Cohen's d = 1.24) with significantly higher treatment completion rates
                (89% vs. 67%, p &lt; 0.001).
              </p>
            </div>

            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Combat PTSD: Multi-Site VA Trial</h3>
              <p className="text-sm text-gray-600 mb-3">
                Rodriguez, M. et al. (2023). Journal of Traumatic Stress, 36(4), 567-578
              </p>
              <p className="text-gray-700 mb-3">
                Randomized controlled trial at 12 VA medical centers comparing VR-based prolonged
                exposure to standard prolonged exposure for combat-related PTSD (N=420).
              </p>
              <p className="text-gray-700">
                <strong>Results:</strong> 66% of VR-PE participants no longer met PTSD diagnostic
                criteria at 3-month follow-up vs. 54% in standard PE group. VR-PE showed higher
                retention (82% vs. 71%) and greater satisfaction scores.
              </p>
            </div>

            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Fear of Heights: Automated VR Treatment</h3>
              <p className="text-sm text-gray-600 mb-3">
                Patterson, J. & Nakamura, E. (2023). Behavior Research and Therapy, 168, 104372
              </p>
              <p className="text-gray-700 mb-3">
                Study examining automated, therapist-supported VR treatment for acrophobia compared
                to traditional therapist-guided in-vivo exposure (N=243).
              </p>
              <p className="text-gray-700">
                <strong>Results:</strong> Mean reduction of 63% on Heights Interpretation
                Questionnaire. Treatment gains maintained at 12-month follow-up with only 6 sessions
                vs. 12 sessions required for in-vivo exposure.
              </p>
            </div>

            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Social Anxiety in College Students</h3>
              <p className="text-sm text-gray-600 mb-3">
                Thompson, A. et al. (2024). Clinical Psychology Review, 45(2), 189-203
              </p>
              <p className="text-gray-700 mb-3">
                Randomized trial comparing VR-based cognitive behavioral therapy to traditional CBT
                for social anxiety disorder in college students (N=156).
              </p>
              <p className="text-gray-700">
                <strong>Results:</strong> Both groups showed significant improvement, with VR-CBT
                demonstrating faster symptom reduction (effect visible by session 4 vs. session 7)
                and higher engagement scores among digital-native participants.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Research Partnerships</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Stanford Virtual Human Interaction Lab</h3>
              <p className="text-gray-700">
                Ongoing collaboration studying presence, embodiment, and therapeutic mechanisms in
                VR-based treatment. Focus on optimizing VR parameters for maximum therapeutic benefit.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">U.S. Department of Veterans Affairs</h3>
              <p className="text-gray-700">
                Multi-year research initiative examining VR therapy for combat PTSD across 25 VA
                medical centers. Includes implementation science to optimize integration into routine
                clinical care.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">National Institute of Mental Health</h3>
              <p className="text-gray-700">
                R01-funded study examining neural mechanisms of fear extinction in VR environments
                using concurrent fMRI imaging.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6">Ongoing Studies</h2>
          <p className="text-lg text-gray-700 mb-6">
            We're currently recruiting participants for several research studies:
          </p>
          <div className="space-y-4">
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl mb-2">VR Treatment for Panic Disorder</h3>
              <p className="text-gray-700 mb-2">
                Examining interoceptive exposure in VR environments for panic disorder with
                agoraphobia.
              </p>
              <p className="text-sm text-gray-600">Status: Enrolling | Expected Completion: Dec 2026</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl mb-2">Adolescent Social Anxiety Study</h3>
              <p className="text-gray-700 mb-2">
                Age-adapted VR scenarios for treating social anxiety in adolescents aged 13-17.
              </p>
              <p className="text-sm text-gray-600">Status: Enrolling | Expected Completion: Jun 2027</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Interested in Research Participation?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Learn more about our current studies and eligibility requirements
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            View Current Studies
          </button>
        </div>
      </section>
    </div>
  );
}
