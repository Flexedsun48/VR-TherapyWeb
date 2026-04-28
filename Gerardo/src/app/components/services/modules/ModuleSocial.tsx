import { Link } from "react-router";
import { Users, ChevronRight } from "lucide-react";

export function ModuleSocial() {
  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 mb-4 text-blue-100">
            <Link to="/services" className="hover:text-white">Services</Link>
            <ChevronRight size={16} />
            <Link to="/services/anxiety-treatment" className="hover:text-white">Anxiety Treatment</Link>
            <ChevronRight size={16} />
            <span className="text-white">Social Anxiety Module</span>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 rounded-lg flex items-center justify-center">
              <Users className="text-white" size={32} />
            </div>
            <div>
              <h1 className="text-4xl">Social Anxiety Module</h1>
              <p className="text-xl text-blue-100">Build Confidence in Social Situations</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Module Overview</h2>
          <p className="text-lg text-gray-700 mb-4">
            Social Anxiety Disorder (SAD) is characterized by intense fear of social situations where
            one might be scrutinized or judged by others. This can make everyday interactions feel
            overwhelming and lead to avoidance of social situations.
          </p>
          <p className="text-lg text-gray-700">
            Our Social Anxiety Module creates realistic virtual social environments where you can
            practice social interactions, receive immediate feedback, and build confidence gradually
            under therapist guidance.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Virtual Social Scenarios</h2>
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">One-on-One Conversations</h3>
              <p className="text-gray-700 mb-3">
                Practice casual conversations with virtual characters in low-pressure settings like
                coffee shops, waiting rooms, or casual meetups.
              </p>
              <div className="text-sm text-gray-600">Difficulty: Beginner</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Small Group Interactions</h3>
              <p className="text-gray-700 mb-3">
                Join virtual small groups (3-5 people) for conversations, lunch meetings, or casual
                gatherings. Practice turn-taking and group dynamics.
              </p>
              <div className="text-sm text-gray-600">Difficulty: Intermediate</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Public Speaking</h3>
              <p className="text-gray-700 mb-3">
                Deliver presentations to virtual audiences of varying sizes. Practice eye contact,
                voice projection, and managing performance anxiety.
              </p>
              <div className="text-sm text-gray-600">Difficulty: Advanced</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Job Interviews</h3>
              <p className="text-gray-700 mb-3">
                Realistic interview simulations with virtual hiring managers. Practice answering
                questions, selling yourself, and managing interview stress.
              </p>
              <div className="text-sm text-gray-600">Difficulty: Advanced</div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Social Events</h3>
              <p className="text-gray-700 mb-3">
                Navigate parties, networking events, and social gatherings. Practice initiating
                conversations, joining groups, and gracefully exiting interactions.
              </p>
              <div className="text-sm text-gray-600">Difficulty: Expert</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Advanced Features</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">AI-Powered Characters</h3>
              <p className="text-gray-600">
                Virtual characters respond naturally to your words and body language, creating
                realistic social exchanges.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Adjustable Audience Reactions</h3>
              <p className="text-gray-600">
                Control how engaged, critical, or supportive virtual people appear to gradually
                increase challenge level.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Performance Replay</h3>
              <p className="text-gray-600">
                Review your sessions with your therapist to identify strengths and areas for
                improvement.
              </p>
            </div>
            <div className="border border-gray-200 p-6 rounded-lg">
              <h3 className="text-lg mb-2">Real-Time Coaching</h3>
              <p className="text-gray-600">
                Your therapist can provide guidance through an earpiece during scenarios without
                breaking immersion.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Skills You'll Develop</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1">Conversation Skills</h4>
                <p className="text-gray-600">Starting, maintaining, and ending conversations naturally</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1">Eye Contact</h4>
                <p className="text-gray-600">Comfortable, appropriate eye contact in various situations</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1">Assertiveness</h4>
                <p className="text-gray-600">Expressing your thoughts and needs clearly and respectfully</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1">Managing Physical Symptoms</h4>
                <p className="text-gray-600">Techniques to control blushing, trembling, and sweating</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1">Cognitive Restructuring</h4>
                <p className="text-gray-600">Challenge negative thoughts about social performance</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-semibold mb-1">Anxiety Management</h4>
                <p className="text-gray-600">Breathing exercises and grounding techniques for real-time use</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl mb-6">Treatment Outcomes</h2>
          <div className="bg-gray-50 p-8 rounded-lg">
            <div className="grid md:grid-cols-3 gap-6 text-center mb-6">
              <div>
                <div className="text-3xl text-blue-600 mb-2">76%</div>
                <div className="text-gray-600">Reduction in Social Anxiety</div>
              </div>
              <div>
                <div className="text-3xl text-blue-600 mb-2">10-14</div>
                <div className="text-gray-600">Sessions to Completion</div>
              </div>
              <div>
                <div className="text-3xl text-blue-600 mb-2">88%</div>
                <div className="text-gray-600">Maintained Gains at 6 Months</div>
              </div>
            </div>
            <p className="text-gray-700 text-center">
              Clinical trial data from 600 participants (2022-2025)
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl mb-4">Build Your Social Confidence</h2>
          <p className="text-lg mb-6 text-blue-100">
            Start practicing social situations in a safe, supportive environment
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Begin Treatment
            </Link>
            <Link
              to="/services/anxiety-treatment"
              className="border-2 border-white px-6 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              All Anxiety Treatments
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
