
import ContactHeader from "../molecules/ContactHeader";
import ContactForm from "../organisms/ContactForm";
import ContactInfoList from "../molecules/ContactInfoList";
import Section from "../../HomePage/atoms/Section";

const ContactSection = () => {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#eef3ff] via-[#f5f8ff] to-white dark:from-[#121631] dark:via-[#141836] dark:to-[#101225]">
      <Section className="py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <ContactHeader />

          <div className="mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>

            <ContactInfoList />
          </div>
        </div>
      </Section>
    </div>
  );
};

export default ContactSection;
