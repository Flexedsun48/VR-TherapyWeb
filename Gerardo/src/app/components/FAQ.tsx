import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: "General",
      questions: [
        {
          q: "What is VR exposure therapy?",
          a: "VR exposure therapy uses virtual reality technology to create safe, controlled environments where patients can confront anxiety-provoking situations. It's based on the proven principles of traditional exposure therapy, but offers greater control, accessibility, and patient comfort."
        },
        {
          q: "Is VR therapy as effective as traditional therapy?",
          a: "Research shows VR exposure therapy is equally effective as traditional in-vivo (real-world) exposure therapy for most anxiety disorders and phobias, with some studies showing even higher completion rates due to increased patient comfort and engagement."
        },
        {
          q: "How long does treatment typically take?",
          a: "Treatment duration varies by condition and individual, but most patients complete treatment in 8-16 sessions. Specific phobias often require fewer sessions (6-10), while PTSD treatment may take 12-20 sessions."
        }
      ]
    },
    {
      category: "For Patients",
      questions: [
        {
          q: "Will I experience motion sickness?",
          a: "Modern VR headsets and our optimized therapeutic environments minimize motion sickness risk. We start with shorter sessions and gradually increase duration. Most patients adapt within 1-2 sessions, and therapists can adjust settings if needed."
        },
        {
          q: "Can I stop a session if I feel too anxious?",
          a: "Absolutely. You're always in control and can remove the headset at any time. Your therapist will work with you to find the right level of challenge - enough to make progress, but not overwhelming."
        },
        {
          q: "Do I need my own VR headset?",
          a: "No. VR therapy is conducted in your therapist's office using their equipment. Some therapists may offer headsets for at-home practice between sessions, but this is optional."
        },
        {
          q: "Is VR therapy covered by insurance?",
          a: "Yes, in most cases. VR therapy sessions are billed under standard psychotherapy codes and are covered by most insurance plans, including Medicare, TRICARE, and major commercial insurers."
        }
      ]
    },
    {
      category: "For Therapists",
      questions: [
        {
          q: "Do I need special training to use TherapyVerse?",
          a: "Yes. We provide comprehensive training (4-12 hours depending on your plan) covering VR exposure therapy protocols, platform usage, and best practices. Training includes CE/CME credits."
        },
        {
          q: "What equipment do I need?",
          a: "You need a VR headset (we support Meta Quest 3, HTC Vive Pro, PlayStation VR2), a computer meeting our specifications (provided with your account), and a dedicated therapy space (10x10 feet minimum)."
        },
        {
          q: "Can I customize scenarios for individual patients?",
          a: "Yes. Our Scenario Creation Engine allows you to adjust difficulty levels, environmental factors, and specific triggers to match each patient's needs and treatment goals."
        },
        {
          q: "How do I bill for VR therapy sessions?",
          a: "VR therapy is billed using standard psychotherapy CPT codes (90832, 90834, 90837). We provide billing support and documentation to assist with insurance claims."
        }
      ]
    },
    {
      category: "Technical",
      questions: [
        {
          q: "What are the system requirements?",
          a: "You need a Windows PC with Intel i5-9600K or equivalent processor, NVIDIA GTX 1660 or higher graphics card, 16GB RAM, and 50GB SSD storage. Full specifications are provided during onboarding."
        },
        {
          q: "Is patient data secure?",
          a: "Yes. We use end-to-end encryption, HIPAA-compliant cloud storage, and regular security audits. All data is stored on secure servers with enterprise-grade access controls."
        },
        {
          q: "What if I experience technical issues during a session?",
          a: "We provide real-time technical support during business hours. Common issues can often be resolved in minutes. We also offer extensive troubleshooting documentation and video guides."
        }
      ]
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-blue-100">
            Find answers to common questions about VR exposure therapy
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqs.map((category, catIndex) => (
            <div key={catIndex} className="mb-12">
              <h2 className="text-3xl mb-6">{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((faq, qIndex) => {
                  const globalIndex = catIndex * 100 + qIndex;
                  const isOpen = openIndex === globalIndex;

                  return (
                    <div key={qIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                      >
                        <span className="font-semibold text-lg">{faq.q}</span>
                        {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                      </button>
                      {isOpen && (
                        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                          <p className="text-gray-700">{faq.a}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-8 rounded-lg shadow-md text-center">
            <h2 className="text-3xl mb-4">Still Have Questions?</h2>
            <p className="text-lg text-gray-700 mb-6">
              Our team is here to help. Contact us for personalized answers to your questions.
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Contact Support
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors">
                Schedule Demo
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
