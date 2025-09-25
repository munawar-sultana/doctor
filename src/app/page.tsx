export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-6">
      {/* Hero Section */}
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800">
          Dr. zafar 
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          MBBS, General Physician – Caring for your health with dedication
        </p>
      </section>

      {/* Doctor Image */}
      <section className="mb-12">
        <img
          src="/zafar3.jpg" // 👉 اپنی تصویر public/doctor.jpg میں رکھیں
          alt="Doctor Photo"
          className="w-48 h-48 rounded-full shadow-lg border-4 border-white"
        />
      </section>

      {/* About Doctor */}
      <section className="max-w-2xl text-center mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          About Me
        </h2>
        <p className="text-gray-600 leading-relaxed">
          I am a certified medical practitioner with over 10 years of experience 
          in providing patient-centered healthcare. My focus is on preventive care, 
          diagnosis, and treatment of a wide range of medical conditions.
        </p>
      </section>

      {/* Services */}
      <section className="max-w-3xl w-full text-center">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold text-gray-800">General Checkup</h3>
            <p className="text-gray-600 mt-2">Routine health check and diagnosis.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold text-gray-800">Consultation</h3>
            <p className="text-gray-600 mt-2">Medical advice and guidance for all ages.</p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow">
            <h3 className="font-semibold text-gray-800">Emergency Care</h3>
            <p className="text-gray-600 mt-2">Quick and reliable medical attention.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
