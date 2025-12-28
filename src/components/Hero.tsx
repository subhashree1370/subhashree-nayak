import Image from "next/image";

export default function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          {/* <h1 className="text-5xl md:text-7xl font-bold mb-4">SUBHASHREE NAYAK</h1> */}
          <h2 className="text-2xl md:text-3xl font-light mb-6">BUILDING SCALABLE CLOUD SYSTEMS</h2>
          <div className="mb-6">
            <p className="text-lg font-semibold">EXPERIENCE</p>
            <p className="text-2xl font-bold">4.5+ Years</p>
          </div>
          <p className="text-lg leading-relaxed">
            I am a Java Developer with 4.5+ years of experience building scalable, cloud-native backend systems for banking, wealth management, and financial services platforms.
            <br /><br />
            My expertise spans Java, Spring Boot, Microservices, AWS, Azure, CI/CD automation, and Infrastructure as Code. I have hands-on experience with event-driven architectures, secure API design, and DevOps pipelines.
            <br /><br />
            I actively use GenAI-assisted development tools to improve delivery speed and code quality, staying at the forefront of modern development practices.
            <br /><br />
            My focus is on creating robust, maintainable systems that scale efficiently and deliver real business value.
          </p>
        </div>
        <div className="flex justify-center">
          <Image
            src="/profile.jpg"
            alt="Subhashree Nayak"
            width={400}
            height={400}
            className="rounded-full shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}