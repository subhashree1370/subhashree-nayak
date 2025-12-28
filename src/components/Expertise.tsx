export default function Expertise() {
  const skills = [
    {
      title: "Java & Spring Boot",
      description: "Backend development with enterprise-grade frameworks"
    },
    {
      title: "Cloud-Native Solutions",
      description: "AWS & Azure infrastructure and deployments"
    },
    {
      title: "Microservices Architecture",
      description: "Scalable, distributed system design"
    },
    {
      title: "CI/CD Automation",
      description: "GitHub Actions, Azure DevOps pipelines"
    },
    {
      title: "Asynchronous Messaging",
      description: "IBM MQ, RabbitMQ, AWS SQS/SNS"
    },
    {
      title: "Secure Applications",
      description: "OAuth2, JWT, and security best practices"
    }
  ];

  return (
    <section id="expertise" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">WHAT I DO BEST</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-2 text-gray-800">{skill.title}</h3>
              <p className="text-gray-600">{skill.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}