import React from "react";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  // ✅ Dummy testimonial data
  const testimonials = [
    {
      id: 1,
      name: "Sophia Martinez",
      role: "Travel Blogger",
      image:
        "https://randomuser.me/api/portraits/women/44.jpg",
      review:
        "The hotel experience exceeded all my expectations. From the moment I arrived, I felt welcomed and pampered. Definitely coming back!",
      rating: 5,
    },
    {
      id: 2,
      name: "James Anderson",
      role: "Business Executive",
      image:
        "https://randomuser.me/api/portraits/men/32.jpg",
      review:
        "Perfect stay for my business trip. The amenities and service were world-class, making my work and relaxation seamless.",
      rating: 4,
    },
    {
      id: 3,
      name: "Ava Johnson",
      role: "Frequent Traveler",
      image:
        "https://randomuser.me/api/portraits/women/68.jpg",
      review:
        "I loved everything about my stay. The rooms were spotless, the view was stunning, and the staff went above and beyond!",
      rating: 5,
    },
  ];

  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-24 py-20 bg-slate-50">
      {/* Section Title */}
      <div className="text-center max-w-2xl mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
          What Our Guests Say
        </h2>
        <p className="text-gray-600 mt-3 text-sm md:text-base">
          Real experiences from our valued guests who enjoyed unforgettable
          stays with us.
        </p>
      </div>

      {/* Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            {/* Profile Image */}
            <img
              src={t.image}
              alt={t.name}
              className="w-16 h-16 rounded-full object-cover mb-4"
            />

            {/* Name & Role */}
            <h3 className="text-lg font-semibold text-gray-800">
              {t.name}
            </h3>
            <p className="text-sm text-gray-500">{t.role}</p>

            {/* Review */}
            <p className="text-gray-600 mt-3 text-sm leading-relaxed">
              "{t.review}"
            </p>

            {/* Rating */}
            <div className="flex mt-4">
              {Array.from({ length: 5 }).map((_, index) => (
                <FaStar
                  key={index}
                  className={`h-4 w-4 ${
                    index < t.rating
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
