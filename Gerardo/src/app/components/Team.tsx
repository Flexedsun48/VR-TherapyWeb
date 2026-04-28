import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Team() {
  const team = [
    {
      name: "Dr. Sarah Chen",
      role: "CEO & Co-Founder",
      bio: "Clinical psychologist specializing in anxiety disorders. Former researcher at Stanford's Virtual Human Interaction Lab.",
      image: "https://images.unsplash.com/photo-1666886573590-5815157da865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc3NDA1NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Michael Rodriguez",
      role: "CTO & Co-Founder",
      bio: "VR engineer with 15 years of experience in immersive technologies. Previously led VR development at Meta.",
      image: "https://images.unsplash.com/photo-1602074882160-e84cb0959e94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc3NDA1NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Dr. James Patterson",
      role: "Chief Medical Officer",
      bio: "Psychiatrist with expertise in PTSD treatment. Served 20 years in military medicine before joining TherapyVerse.",
      image: "https://images.unsplash.com/photo-1516841273335-e39b37888115?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc3NDA1NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Dr. Emily Nakamura",
      role: "Director of Clinical Research",
      bio: "Neuroscientist focused on fear conditioning and extinction. Published over 40 peer-reviewed papers on exposure therapy.",
      image: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc3NDA1NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Alex Thompson",
      role: "VP of Product",
      bio: "Healthcare technology veteran with a passion for user-centered design. Former product lead at Epic Systems.",
      image: "https://images.unsplash.com/photo-1651186857043-f857917c6d6b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc3NDA1NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    },
    {
      name: "Dr. Maria Santos",
      role: "Clinical Training Director",
      bio: "Licensed therapist specializing in training clinicians on evidence-based VR therapy protocols.",
      image: "https://images.unsplash.com/photo-1666886573590-5815157da865?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc3NDA1NTY5fDA&ixlib=rb-4.1.0&q=80&w=1080"
    }
  ];

  return (
    <div>
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-4">Our Team</h1>
          <p className="text-xl text-blue-100">
            World-class experts in psychology, neuroscience, and virtual reality technology
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl mb-4">Leadership Team</h2>
            <p className="text-xl text-gray-600">
              Meet the innovators revolutionizing mental health treatment
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                <ImageWithFallback
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl mb-1">{member.name}</h3>
                  <div className="text-blue-600 font-semibold mb-3">{member.role}</div>
                  <p className="text-gray-600">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl mb-6 text-center">Advisory Board</h2>
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Dr. Robert Meyer</h3>
              <div className="text-gray-600 mb-2">Professor Emeritus, Harvard Medical School</div>
              <p className="text-gray-700">
                Leading researcher in cognitive behavioral therapy and exposure-based treatments for over 30 years.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Dr. Lisa Thornton</h3>
              <div className="text-gray-600 mb-2">Director, National Institute of Mental Health</div>
              <p className="text-gray-700">
                Expert in translational research, bridging laboratory findings to clinical applications.
              </p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl mb-2">Jeremy Bailenson, PhD</h3>
              <div className="text-gray-600 mb-2">Founder, Stanford Virtual Human Interaction Lab</div>
              <p className="text-gray-700">
                Pioneer in virtual reality research with over 200 publications on VR psychology and behavior.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Join Our Team</h2>
          <p className="text-xl text-gray-600 mb-8">
            We're always looking for talented individuals who share our passion for transforming mental health care.
            Check out our open positions and help us shape the future of therapy.
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
            View Careers
          </button>
        </div>
      </section>
    </div>
  );
}
