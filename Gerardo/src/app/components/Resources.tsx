import { BookOpen, Video, FileText, Download } from "lucide-react";

export function Resources() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Resources</h1>
          <p className="text-xl text-blue-100">
            Educational materials, guides, and tools for therapists and patients
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Articles</h3>
              <p className="text-gray-600">Clinical guides and best practices</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Video className="text-purple-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Webinars</h3>
              <p className="text-gray-600">Expert presentations and training</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileText className="text-indigo-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Case Studies</h3>
              <p className="text-gray-600">Real-world treatment examples</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="text-blue-600" size={32} />
              </div>
              <h3 className="text-xl mb-2">Downloads</h3>
              <p className="text-gray-600">Forms, handouts, and tools</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8">Featured Articles</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="text-sm text-blue-600 mb-2">Clinical Guide</div>
                <h3 className="text-2xl mb-3">Getting Started with VR Exposure Therapy</h3>
                <p className="text-gray-600 mb-4">
                  A comprehensive guide for therapists new to VR-based treatment, covering equipment
                  setup, patient preparation, and best practices for effective sessions.
                </p>
                <button className="text-blue-600 font-semibold hover:text-blue-700">
                  Read More →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="text-sm text-purple-600 mb-2">Patient Education</div>
                <h3 className="text-2xl mb-3">What to Expect in VR Therapy</h3>
                <p className="text-gray-600 mb-4">
                  Help patients understand the VR therapy process, address common concerns, and set
                  realistic expectations for treatment outcomes.
                </p>
                <button className="text-purple-600 font-semibold hover:text-purple-700">
                  Read More →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="text-sm text-indigo-600 mb-2">Research Review</div>
                <h3 className="text-2xl mb-3">The Science Behind VR Exposure Therapy</h3>
                <p className="text-gray-600 mb-4">
                  An accessible overview of the neuroscience and psychological mechanisms that make VR
                  exposure therapy effective for anxiety disorders.
                </p>
                <button className="text-indigo-600 font-semibold hover:text-indigo-700">
                  Read More →
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="p-6">
                <div className="text-sm text-blue-600 mb-2">Best Practices</div>
                <h3 className="text-2xl mb-3">Maximizing Treatment Adherence</h3>
                <p className="text-gray-600 mb-4">
                  Strategies to keep patients engaged throughout treatment, reduce dropout rates, and
                  achieve optimal therapeutic outcomes.
                </p>
                <button className="text-blue-600 font-semibold hover:text-blue-700">
                  Read More →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8">Webinars & Training</h2>
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-6">
                <div className="w-48 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded flex items-center justify-center flex-shrink-0">
                  <Video className="text-white" size={48} />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-2">Upcoming Webinar • May 15, 2026</div>
                  <h3 className="text-2xl mb-2">Advanced Techniques in VR Phobia Treatment</h3>
                  <p className="text-gray-700 mb-3">
                    Join Dr. Sarah Chen for an in-depth exploration of advanced exposure techniques,
                    managing difficult cases, and optimizing treatment protocols.
                  </p>
                  <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors">
                    Register Now
                  </button>
                </div>
              </div>
            </div>

            <div className="border border-gray-200 rounded-lg p-6">
              <div className="flex items-start gap-6">
                <div className="w-48 h-32 bg-gradient-to-br from-purple-600 to-indigo-600 rounded flex items-center justify-center flex-shrink-0">
                  <Video className="text-white" size={48} />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-2">On-Demand</div>
                  <h3 className="text-2xl mb-2">Introduction to VR Therapy for PTSD</h3>
                  <p className="text-gray-700 mb-3">
                    Dr. James Patterson covers the fundamentals of VR-based PTSD treatment, including
                    trauma-informed approaches and veteran-specific considerations.
                  </p>
                  <button className="bg-purple-600 text-white px-6 py-2 rounded hover:bg-purple-700 transition-colors">
                    Watch Recording
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8">Case Studies</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">Overcoming Flight Phobia in 8 Sessions</h3>
              <p className="text-gray-600 mb-4">
                How a 42-year-old executive conquered her fear of flying and booked an international
                business trip after years of avoidance.
              </p>
              <button className="text-blue-600 font-semibold">Read Case Study →</button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">Combat Veteran Returns to Civilian Life</h3>
              <p className="text-gray-600 mb-4">
                A Marine Corps veteran's journey through VR-based PTSD treatment and successful
                reintegration after deployment trauma.
              </p>
              <button className="text-blue-600 font-semibold">Read Case Study →</button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-3">From Social Avoidance to Career Advancement</h3>
              <p className="text-gray-600 mb-4">
                How VR social anxiety treatment helped a software engineer overcome public speaking
                fears and secure a leadership role.
              </p>
              <button className="text-blue-600 font-semibold">Read Case Study →</button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-8">Downloadable Resources</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <FileText className="text-blue-600" size={24} />
                <div>
                  <h3 className="font-semibold">Patient Consent Form</h3>
                  <p className="text-sm text-gray-600">HIPAA-compliant consent for VR therapy</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Download size={20} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <FileText className="text-blue-600" size={24} />
                <div>
                  <h3 className="font-semibold">Subjective Units of Distress Scale (SUDS)</h3>
                  <p className="text-sm text-gray-600">Track anxiety levels during treatment</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Download size={20} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <FileText className="text-blue-600" size={24} />
                <div>
                  <h3 className="font-semibold">VR Therapy Patient Handbook</h3>
                  <p className="text-sm text-gray-600">Comprehensive guide for patients</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Download size={20} />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50">
              <div className="flex items-center gap-4">
                <FileText className="text-blue-600" size={24} />
                <div>
                  <h3 className="font-semibold">Insurance Billing Guide</h3>
                  <p className="text-sm text-gray-600">CPT codes and reimbursement information</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700">
                <Download size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-4">Need More Information?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact our team for personalized guidance and support
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
}
