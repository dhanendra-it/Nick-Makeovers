const ReviewsSection = () => {
  const reviews = [
    {
      text: "Best bridal makeup experience. My makeup stayed flawless till the vidaai!",
      name: "Priya",
    },
    {
      text: "Natural, elegant look. Everyone loved it.",
      name: "Sanya",
    },
    {
      text: "Professional team and timely service — highly recommend!",
      name: "Neha",
    },
  ];

  return (
    <section id="reviews" className="py-16 px-6 bg-[#1b1b1b] text-white">
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <h3 className="text-2xl md:text-3xl font-bold text-center text-[#caa76d] mb-10">
          Loved by Hundreds of Brides in Bhopal ❤
        </h3>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-[#caa76d]/30 rounded-xl p-6 
              hover:border-[#caa76d] transition duration-300"
            >
              <div className="text-[#caa76d] text-sm">★★★★★</div>

              <p className="mt-3 text-sm text-gray-300 leading-relaxed">
                “{review.text}”
              </p>

              <div className="mt-4 text-xs text-gray-500">
                — {review.name}, Bhopal
              </div>
            </div>
          ))}
        </div>

        {/* Link */}
        <div className="text-center mt-8">
          <a
            href="https://www.google.com/maps/place/Nick+Makeovers+%7C+Salon+%26+Makeup+Studio/@23.2711584,77.460102,574m/data=!3m1!1e3!4m8!3m7!1s0x397c697b43596fd3:0x85ebed625f35557f!8m2!3d23.2718263!4d77.4591926!9m1!1b1!16s%2Fg%2F11ynk60ywm?entry=ttu&g_ep=EgoyMDI2MDIxOC4wIKXMDSoASAFQAw%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-[#caa76d] hover:underline"
          >
            Read all reviews →
          </a>
        </div>

      </div>
    </section>
  );
};

export default ReviewsSection;