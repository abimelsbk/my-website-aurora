import { Code2, Database, Layout, Server, Smartphone, Zap } from 'lucide-react';

const skills = [
  { name: 'Frontend Development', icon: Layout, description: 'React, TypeScript, Tailwind CSS' },
  { name: 'Backend Development', icon: Server, description: 'Node.js, Express, REST APIs' },
  { name: 'Database Management', icon: Database, description: 'PostgreSQL, MongoDB, Supabase' },
  { name: 'Full Stack', icon: Code2, description: 'End-to-end application development' },
  { name: 'Responsive Design', icon: Smartphone, description: 'Mobile-first, cross-platform UIs' },
  { name: 'Performance', icon: Zap, description: 'Optimization & best practices' },
];

const experience = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Company',
    period: '2022 - Present',
    description: 'Leading development of scalable web applications using modern tech stack.',
  },
  {
    title: 'Full Stack Developer',
    company: 'Startup Inc',
    period: '2020 - 2022',
    description: 'Built and maintained multiple client-facing applications.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">About Me</h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="mb-8">
              <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-7xl font-bold shadow-xl mb-6">
                A
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Full Stack Developer</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                Passionate about crafting exceptional digital experiences through clean code and thoughtful design.
                With expertise spanning both frontend and backend development, I build robust applications that
                solve real-world problems.
              </p>
              <p className="text-gray-600 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open source,
                or sharing knowledge with the developer community.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Experience</h3>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
                  <h4 className="text-xl font-semibold text-gray-900">{exp.title}</h4>
                  <p className="text-blue-600 font-medium">{exp.company}</p>
                  <p className="text-sm text-gray-500 mb-2">{exp.period}</p>
                  <p className="text-gray-600">{exp.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Education</h3>
              <div className="border-l-4 border-cyan-600 pl-4 py-2">
                <h4 className="text-xl font-semibold text-gray-900">Computer Science</h4>
                <p className="text-cyan-600 font-medium">University Name</p>
                <p className="text-sm text-gray-500">2016 - 2020</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Skills & Expertise</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-gray-50 rounded-xl hover:shadow-lg transition-all hover:scale-105 border border-gray-100"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-white" size={24} />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 mb-2">{skill.name}</h4>
                  <p className="text-gray-600 text-sm">{skill.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
