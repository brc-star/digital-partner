import { Metadata } from 'next';
import { Mail, Phone, MapPin, Award } from 'lucide-react';
import { COMPANY } from '@/lib/constants';
import { ContactForm } from '@/components/forms/contact-form';

export const metadata: Metadata = {
  title: 'Contact | BRC STAR',
  description: 'Get in touch with BRC STAR for your next digital project.',
};

export default function ContactPage() {
  return (
    <main className="py-24 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-playfair font-bold text-brand-900 mb-6">
            Get in Touch
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ready to start your next project? Have a question about our services? 
            We're here to help you transform your digital presence.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form Column */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-slate-100">
            <h2 className="text-2xl font-semibold text-brand-900 mb-8">Send us a message</h2>
            <ContactForm />
          </div>

          {/* Contact Info Column */}
          <div className="space-y-8">
            <div className="bg-brand-900 text-white p-8 rounded-3xl shadow-lg">
              <h3 className="text-xl font-semibold mb-8">Contact Information</h3>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="mt-1 mr-4 text-accent-500 shrink-0" size={24} />
                  <div>
                    <p className="text-sm text-brand-50/70 mb-1">Email</p>
                    <a href={`mailto:${COMPANY.email}`} className="text-lg hover:text-accent-400 transition-colors">
                      {COMPANY.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Phone className="mt-1 mr-4 text-accent-500 shrink-0" size={24} />
                  <div>
                    <p className="text-sm text-brand-50/70 mb-1">Phone</p>
                    <a href={`tel:${COMPANY.phone.replace(/\s+/g, '')}`} className="text-lg hover:text-accent-400 transition-colors">
                      {COMPANY.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start">
                  <MapPin className="mt-1 mr-4 text-accent-500 shrink-0" size={24} />
                  <div>
                    <p className="text-sm text-brand-50/70 mb-1">Address</p>
                    <address className="text-lg not-italic text-brand-50">
                      {COMPANY.address.street}<br />
                      {COMPANY.address.city}, {COMPANY.address.state}<br />
                      {COMPANY.address.country}
                    </address>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
              <h3 className="text-xl font-semibold text-brand-900 mb-6">Recognitions</h3>
              <div className="space-y-4">
                {COMPANY.recognition.map((item, idx) => (
                  <div key={idx} className="flex items-center text-slate-700 font-medium">
                    <Award className="mr-3 text-accent-500 shrink-0" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
