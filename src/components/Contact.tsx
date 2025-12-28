export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-8 text-gray-900">LET'S WORK TOGETHER</h2>
        <p className="text-center text-lg text-gray-600 mb-12 max-w-2xl mx-auto">
          I'm currently open to new opportunities in backend development, cloud architecture, and DevOps engineering. Feel free to reach out!
        </p>
        <div className="flex justify-center space-x-8 mb-12">
          <a href="mailto:subhashreenayak530@gmail.com" className="text-blue-600 hover:underline">EMAIL</a>
          <a href="https://linkedin.com/in/--subhashree--nayak" className="text-blue-600 hover:underline">LINKEDIN</a>
          <span className="text-gray-600">DOWNLOAD RESUME</span>
        </div>
        <div className="max-w-md mx-auto">
          <form className="space-y-4">
            <input type="text" placeholder="YOUR NAME" className="w-full p-3 border border-gray-300 rounded" />
            <input type="email" placeholder="YOUR EMAIL" className="w-full p-3 border border-gray-300 rounded" />
            <input type="text" placeholder="SUBJECT" className="w-full p-3 border border-gray-300 rounded" />
            <textarea placeholder="MESSAGE" rows={4} className="w-full p-3 border border-gray-300 rounded"></textarea>
            <button type="submit" className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700">SEND MESSAGE</button>
          </form>
        </div>
        <div className="text-center mt-12">
          <p className="text-gray-600">SUBHASHREE NAYAK</p>
          <p className="text-sm text-gray-500">Java Backend Developer specializing in cloud-native solutions and microservices architecture.</p>
          <div className="flex justify-center space-x-4 mt-4">
            <a href="mailto:subhashreenayak530@gmail.com">📧</a>
            <a href="https://linkedin.com/in/--subhashree--nayak">💼</a>
            <a href="https://github.com/subhashree1370">🐙</a>
          </div>
          <p className="text-xs text-gray-400 mt-4">© 2025 Subhashree Nayak. All rights reserved.</p>
          <a href="#about" className="text-blue-600 hover:underline">BACK TO TOP ↑</a>
        </div>
      </div>
    </section>
  );
}