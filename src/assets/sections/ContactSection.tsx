import { motion } from "framer-motion";
import ContactForm from "../components/FormComponent";

const ContactSection = ({ contactRef }: { contactRef: React.RefObject<HTMLInputElement> }) => {
  return (
    <section
      id="contact"
      ref={contactRef}
      className="w-full bg-black py-24 md:py-32 px-4 md:px-12 relative overflow-hidden"
    >
      <div className="max-w-[1400px] mx-auto z-10 relative">
        
        {/* Standardized Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24 w-full">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white font-league font-bold text-5xl md:text-8xl tracking-tighter leading-[0.8]"
          >
            CONTACT <span className="text-neutral-600">US.</span>
          </motion.h2>
          <p className="mt-8 text-neutral-500 font-barlow text-sm md:text-xl max-w-4xl leading-relaxed uppercase tracking-widest text-center mx-auto">
             Initialize connection. Technical support and project inquiries.
          </p>
        </div>

        <ContactForm />
      </div>

      {/* Background Decorative Element */}
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-white/[0.01] rounded-full blur-[120px] pointer-events-none" />
    </section>
  );
};

export default ContactSection;
