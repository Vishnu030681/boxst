@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    overflow-x: hidden;
    font-family: 'DM Sans', sans-serif;
  }
}

@layer utilities {
  .reveal {
    opacity: 0;
    transform: translateY(40px);
    transition: opacity 0.7s ease, transform 0.7s ease;
  }
  .reveal.visible {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(30px); }
  to   { opacity: 1; transform: translateY(0); }
}

@keyframes fadeIn {
  from { opacity: 0; }
  to   { opacity: 1; }
}

@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}

.animate-fade-up {
  animation: fadeUp 0.8s ease both;
}
.animate-fade-in {
  animation: fadeIn 1.2s ease both;
}
.animate-marquee {
  animation: marquee 22s linear infinite;
}

.delay-200 { animation-delay: 0.2s; }
.delay-400 { animation-delay: 0.4s; }
.delay-600 { animation-delay: 0.6s; }
.delay-800 { animation-delay: 0.8s; }

/* Hero gradient blob */
.hero-blob {
  background: radial-gradient(circle, rgba(216,27,96,0.06) 0%, transparent 70%);
}

/* Pink underline on service cards */
.service-card::before {
  content: '';
  position: absolute;
  bottom: 0; left: 0; right: 0;
  height: 3px;
  background: #D81B60;
  transform: scaleX(0);
  transition: transform 0.3s ease;
  transform-origin: left;
}
.service-card:hover::before {
  transform: scaleX(1);
}

/* Gradient line under hero */
.hero-line {
  background: linear-gradient(90deg, transparent, #D81B60, transparent);
}

/* Footer logo invert for dark bg */
.footer-logo {
  filter: brightness(0) invert(1);
  opacity: 0.9;
}
