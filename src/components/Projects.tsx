export default function Projects() {
  const projects = [
    {
      title: "AWS ECS CI/CD with Terraform",
      description: "An end-to-end CI/CD solution for deploying containerized backend applications on AWS ECS, with infrastructure fully managed using Terraform.",
      demonstrates: [
        "Infrastructure provisioning using Terraform",
        "Dockerized deployments to AWS ECS",
        "Automated CI/CD with GitHub Actions",
        "Secure IAM and environment-based deployments"
      ],
      techStack: ["AWS ECS", "Terraform", "Docker", "GitHub Actions", "IAM"],
      link: "https://github.com/subhashree1370/aws-ecs-cicd-terraform"
    },
    {
      title: "AWS Monitoring & Alerting Automation",
      description: "A production-ready monitoring and alerting framework to detect failures, performance degradation, and infrastructure issues in real time.",
      demonstrates: [
        "CloudWatch metrics and alarms",
        "Real-time alerts via Amazon SNS",
        "Lambda-based alert processing / auto-remediation",
        "Monitoring defined as reusable Infrastructure as Code"
      ],
      techStack: ["AWS CloudWatch", "SNS", "Lambda", "Terraform"],
      link: "https://github.com/subhashree1370/aws-monitoring-alerting-automation"
    },
    {
      title: "Azure DevOps CI/CD – App Service",
      description: "A CI/CD pipeline using Azure DevOps to build, containerize, and deploy applications automatically to Azure App Service.",
      demonstrates: [
        "YAML-based Azure DevOps pipelines",
        "Docker-based builds",
        "Automated deployments on code commit",
        "Environment-specific deployment control"
      ],
      techStack: ["Azure DevOps", "Docker", "Azure App Service", "YAML Pipelines"],
      link: "https://github.com/subhashree1370/azure-devops-cicd-app-service"
    },
    {
      title: "Azure Infrastructure with Terraform",
      description: "Infrastructure-as-Code solution for provisioning and managing Azure resources consistently across environments using Terraform, integrated with CI/CD.",
      demonstrates: [
        "Azure resource provisioning via Terraform",
        "Secure Terraform state management",
        "CI/CD-driven infrastructure updates",
        "Drift prevention and compliance"
      ],
      techStack: ["Azure", "Terraform", "Azure DevOps Pipelines"],
      link: "https://github.com/subhashree1370/azure-terraform-infrastructure"
    }
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">PERSONAL PROJECTS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold mb-4 text-gray-800">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <h4 className="font-semibold mb-2 text-gray-800">WHAT IT DEMONSTRATES</h4>
              <ul className="list-disc list-inside mb-4 text-gray-600">
                {project.demonstrates.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
              <h4 className="font-semibold mb-2 text-gray-800">TECH STACK</h4>
              <p className="text-gray-600 mb-4">{project.techStack.join(", ")}</p>
              <a href={project.link} className="text-blue-600 hover:underline">View on GitHub</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}