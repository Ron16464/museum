import { ContactForm } from "@/components/public/ContactForm";
import { Mail, MapPin, Phone } from "lucide-react";

export const dynamic = 'force-dynamic';

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="mb-3 text-4xl font-serif text-neutral-900">Contact Us</h1>
          <p className="text-neutral-600 max-w-2xl text-lg">
            We're here to help. Reach out to us with any questions or inquiries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Info */}
          <div className="lg:col-span-4 space-y-8">
            <div>
                <h3 className="font-serif text-xl mb-4">Visit Us</h3>
                <div className="flex items-start space-x-3 text-neutral-600">
                    <MapPin className="w-5 h-5 mt-1 flex-shrink-0" />
                    <p>
                        123 Art Avenue<br/>
                        Minneapolis, MN 55401<br/>
                        United States
                    </p>
                </div>
            </div>

            <div>
                <h3 className="font-serif text-xl mb-4">Call Us</h3>
                <div className="flex items-center space-x-3 text-neutral-600">
                    <Phone className="w-5 h-5 flex-shrink-0" />
                    <p>+1 (612) 555-0123</p>
                </div>
                <p className="text-sm text-neutral-500 mt-2 ml-8">Mon - Fri, 10am - 5pm CST</p>
            </div>

            <div>
                <h3 className="font-serif text-xl mb-4">Email Us</h3>
                <div className="flex items-center space-x-3 text-neutral-600">
                    <Mail className="w-5 h-5 flex-shrink-0" />
                    <p>info@visualartsminnesota.com</p>
                </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

        </div>
      </div>
    </div>
  );
}
