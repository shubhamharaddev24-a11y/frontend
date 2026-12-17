import React, { useEffect, useRef } from "react";
import { motion as Motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Users, Camera, Award, ArrowUpRight } from "lucide-react";

const PhotoCounter = () => {
  const navigate = useNavigate();
  const hasAnimatedRef = useRef(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  const customers = useMotionValue(0);
  const projects = useMotionValue(0);
  const years = useMotionValue(0);

  const customersCount = useSpring(customers, { stiffness: 90, damping: 28 });
  const projectsCount = useSpring(projects, { stiffness: 90, damping: 28 });
  const yearsCount = useSpring(years, { stiffness: 90, damping: 28 });

  const displayCustomers = useTransform(customersCount, (latest) =>
    Math.round(latest).toLocaleString("en-IN")
  );
  const displayProjects = useTransform(projectsCount, (latest) =>
    Math.round(latest).toLocaleString("en-IN")
  );
  const displayYears = useTransform(yearsCount, (latest) => Math.round(latest));

  useEffect(() => {
    if (!isInView || hasAnimatedRef.current) return;
    hasAnimatedRef.current = true;

    const t1 = setTimeout(() => customers.set(10000), 150);
    const t2 = setTimeout(() => projects.set(500), 400);
    const t3 = setTimeout(() => years.set(25), 650);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [isInView, customers, projects, years]);

  const handleBookNow = () => {
    if (localStorage.getItem("token") && localStorage.getItem("user")) {
      navigate("/dashboard?mode=client");
    } else {
      navigate("/login?redirect=%2Fdashboard%3Fmode%3Dclient");
    }
  };

  const stats = [
    {
      value: displayCustomers,
      suffix: "+",
      label: "Clients & Families Served",
      detail: "Across weddings, portraits & commercial print",
      Icon: Users
    },
    {
      value: displayProjects,
      suffix: "+",
      label: "Weddings & Digital Launches",
      detail: "Cinematic films, brand systems & websites delivered",
      Icon: Camera
    },
    {
      value: displayYears,
      suffix: "+ Yrs",
      label: "Family Studio Heritage",
      detail: "Continuous trust across Murbad, Thane & Mumbai",
      Icon: Award
    }
  ];

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 bg-brandBg border-t border-brandBorder/60 transition-colors duration-300"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-2xl mx-auto mb-12 space-y-2.5"
        >
          <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.25em] text-[#5E9400] dark:text-[#76B900]">
            PROVEN TRACK RECORD
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-brandTextPrimary">
            Decades of Craft. Built for Today.
          </h2>
          <p className="text-xs sm:text-sm text-brandTextMuted font-light leading-relaxed">
            Grounded in 25+ years of studio reliability and expanded into custom websites, Google business promotion, and verified creator shoot opportunities.
          </p>
        </Motion.div>

        <div className="grid gap-5 sm:grid-cols-3 max-w-5xl mx-auto">
          {stats.map((stat, index) => {
            const IconComponent = stat.Icon;
            return (
              <Motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-2xl border border-brandBorder bg-brandSurface p-7 text-center transition-all duration-300 hover:border-[#76B900]/55 hover:shadow-lg"
              >
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#76B900]/12 border border-[#76B900]/25 text-[#5E9400] dark:text-[#76B900] mb-4">
                  <IconComponent size={20} />
                </div>

                <div className="font-serif text-4xl sm:text-[2.75rem] font-normal text-[#09090B] dark:text-[#FAF6F0] leading-none">
                  <Motion.span>{stat.value}</Motion.span>
                  <span className="text-[#5E9400] dark:text-[#76B900] text-2xl sm:text-3xl ml-0.5">
                    {stat.suffix}
                  </span>
                </div>

                <div className="h-[2px] w-10 mx-auto rounded-full bg-[#76B900]/60 my-3.5" />

                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-brandTextPrimary">
                  {stat.label}
                </p>
                <p className="mt-1 text-xs text-brandTextMuted font-light">
                  {stat.detail}
                </p>
              </Motion.div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <button
            type="button"
            onClick={handleBookNow}
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold uppercase tracking-[0.16em] transition-all shadow-md hover:scale-[1.03] cursor-pointer"
          >
            <span>Start Your Project With Us</span>
            <ArrowUpRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default PhotoCounter;
