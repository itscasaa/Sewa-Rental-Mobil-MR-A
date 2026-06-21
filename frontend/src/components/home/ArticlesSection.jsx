import React from "react";
import { Link } from "react-router-dom";
import { Calendar, User, ArrowRight } from "lucide-react";
import articles from "../../data/articles";

export default function ArticlesSection() {
  return (
    <section id="articles-section" className="py-20 md:py-28 bg-charcoal text-ivory border-t border-steel/50">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="text-xs md:text-sm font-bold uppercase tracking-widest text-gold">
            Artikel
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory">
            Artikel & Edukasi Perjalanan
          </h2>
          <div className="w-16 h-1 bg-gold rounded-full mx-auto" />
          <p className="text-sm text-platinum leading-relaxed">
            Ikuti kabar terbaru, info tips, serta panduan eksklusif seputar sewa mobil mewah di Jakarta dari redaksi Mr A Rent Car.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((post) => (
            <article
              key={post.id}
              className="group bg-white border border-steel rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Article Image */}
                <div className="relative h-48 w-full overflow-hidden bg-charcoal">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    onError={(e) => {
                      e.target.style.display = "none";
                      e.target.nextSibling.style.display = "flex";
                    }}
                  />
                  {/* Fallback Display */}
                  <div className="hidden absolute inset-0 bg-gradient-to-tr from-[#111111] via-[#2A2A30] to-[#C99700]/70 flex flex-col justify-center items-center text-white p-4 text-center">
                    <span className="font-display font-semibold text-base">{post.title}</span>
                    <span className="text-[10px] text-gold mt-1.5 uppercase tracking-widest">{post.category}</span>
                  </div>

                  <span className="absolute left-4 top-4 bg-gold text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-md">
                    {post.category}
                  </span>
                </div>

                {/* Article Copy */}
                <div className="p-6 space-y-3">
                  {/* Meta stats */}
                  <div className="flex items-center gap-4 text-[11px] text-platinum font-semibold">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} className="text-gold" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} className="text-gold" />
                      {post.author}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-ivory line-clamp-2 group-hover:text-gold transition-colors duration-200">
                    {post.title}
                  </h3>

                  <p className="text-xs text-platinum leading-relaxed line-clamp-3">
                    {post.snippet}
                  </p>
                </div>
              </div>

              {/* Read More button */}
              <div className="p-6 pt-0">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-gold group-hover:gap-2 transition-all uppercase tracking-wider"
                >
                  Baca Selengkapnya
                  <ArrowRight size={12} />
                </Link>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
