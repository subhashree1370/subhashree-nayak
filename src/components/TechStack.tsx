export default function TechStack() {
  const tech = {
    languages: ["Java", "Python", "Shell"],
    frameworks: ["Spring", "Spring Boot", "Spring Security"],
    cloud: ["AWS (ECS, EKS, S3, IAM, SQS, SNS, CloudWatch)", "Azure"],
    devops: ["Docker", "Terraform", "GitHub Actions", "Azure DevOps"],
    messaging: ["IBM MQ", "RabbitMQ", "AWS SQS"],
    monitoring: ["CloudWatch", "SNS", "Lambda", "Grafana", "Splunk"]
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">TECHNOLOGIES</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">LANGUAGES</h3>
            <ul className="space-y-2">
              {tech.languages.map((item, index) => (
                <li key={index} className="text-gray-600">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">FRAMEWORKS</h3>
            <ul className="space-y-2">
              {tech.frameworks.map((item, index) => (
                <li key={index} className="text-gray-600">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">CLOUD</h3>
            <ul className="space-y-2">
              {tech.cloud.map((item, index) => (
                <li key={index} className="text-gray-600">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">DEVOPS & IAC</h3>
            <ul className="space-y-2">
              {tech.devops.map((item, index) => (
                <li key={index} className="text-gray-600">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">MESSAGING</h3>
            <ul className="space-y-2">
              {tech.messaging.map((item, index) => (
                <li key={index} className="text-gray-600">{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-800">MONITORING</h3>
            <ul className="space-y-2">
              {tech.monitoring.map((item, index) => (
                <li key={index} className="text-gray-600">{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}