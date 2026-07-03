import React, { useState, useRef } from 'react';
import { Phone, MessageSquare, Mail, MapPin, Upload, FileCheck, CheckCircle, Clock, AlertTriangle, Star, CheckSquare } from 'lucide-react';
import { Page, LOCALITIES, REVIEWS } from '../types';

interface ContactViewProps {
  setCurrentPage: (page: Page) => void;
}

export default function ContactView({ setCurrentPage }: ContactViewProps) {
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    postcode: '',
    problemType: 'Leak Repair',
    message: '',
  });

  // Simulated image upload state
  const [uploadedPhoto, setUploadedPhoto] = useState<{ name: string; size: string; preview: string } | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Form submission status
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form errors
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const problemTypes = [
    'Leak Repair',
    'Storm Damage',
    'Tile & Slate Replacement',
    'Roof Inspection / Maintenance',
    'Conservatory Flashing / Valley Drips',
    'Other Roofing Problem'
  ];

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const simulatePhotoUpload = (fileName: string, fileSize: number) => {
    const sizeInMB = (fileSize / (1024 * 1024)).toFixed(2);
    setUploadedPhoto({
      name: fileName,
      size: `${sizeInMB} MB`,
      // standard high-quality slate tile preview image
      preview: 'https://images.unsplash.com/photo-1622322316447-750d535b443c?auto=format&fit=crop&w=400&q=80'
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const file = e.dataTransfer.files[0];
      simulatePhotoUpload(file.name, file.size);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      simulatePhotoUpload(file.name, file.size);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  // Form validation
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Please provide your name';
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a contact phone number';
    } else if (!/^[0-9+\s()]{10,15}$/.test(formData.phone.replace(/\s+/g, ''))) {
      newErrors.phone = 'Please provide a valid phone number (e.g., 07835 375466)';
    }
    if (!formData.postcode.trim()) newErrors.postcode = 'Postcode is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      window.scrollTo({ top: 300, behavior: 'smooth' });
    }, 1500);
  };

  return (
    <div className="space-y-0 bg-brand-sand">
      
      {/* 1. COMPACT HERO SECTION */}
      <section className="bg-brand-charcoal text-white py-16 relative overflow-hidden border-b border-brand-terracotta/20">
        <div className="absolute inset-0 bg-[radial-gradient(#C1592B_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 text-center">
          <span className="text-xs font-bold text-brand-terracotta tracking-widest uppercase bg-brand-terracotta/10 px-2.5 py-1 rounded">
            Free Quotes & Callouts
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-black uppercase tracking-tight text-white mt-4 max-w-3xl mx-auto leading-none">
            Let's Sort Your Roof
          </h1>
          <p className="text-gray-300 text-sm md:text-base max-w-xl mx-auto mt-4 leading-relaxed font-medium">
            Emergency leak? Wind-blown clay tiles? Tell Ben about your problem below, or speed-dial his mobile directly for an immediate on-site response.
          </p>

          <div className="mt-8">
            <a 
              href="tel:+447835375466"
              className="inline-flex items-center gap-3 bg-brand-terracotta hover:bg-brand-terracotta/95 text-white font-display text-lg uppercase tracking-wider font-black px-8 py-4 rounded-xl shadow-lg hover:shadow-brand-terracotta/15 transition-all duration-150 active:scale-95"
            >
              <Phone className="w-5 h-5 fill-current" />
              <span>Tap to Call Ben Now</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. CONTACT OPTIONS GRID */}
      <section className="py-12 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Option 1: Mobile Call */}
          <a 
            href="tel:+447835375466"
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1 block duration-200"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-terracotta rounded-xl text-white">
                <Phone className="w-6 h-6 fill-current" />
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Fastest for Emergencies</span>
                <h3 className="font-display text-lg text-brand-charcoal uppercase font-bold mt-0.5">Call Ben Direct</h3>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-4 leading-relaxed font-medium">
              Slipped slates, active leaks during rain, or structural hazards. Ring Ben directly on <strong className="text-brand-terracotta">07835 375466</strong> for a swift response.
            </p>
            <div className="text-xs font-bold text-brand-slate uppercase tracking-wider mt-4 group-hover:underline flex items-center gap-1">
              <span>Press to Call Now</span> &rarr;
            </div>
          </a>

          {/* Option 2: WhatsApp Chat */}
          <a 
            href="https://wa.me/447835375466"
            target="_blank"
            rel="noreferrer"
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all group hover:-translate-y-1 block duration-200"
          >
            <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-600 rounded-xl text-white">
                <MessageSquare className="w-6 h-6 fill-current" />
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Send Photo / Message</span>
                <h3 className="font-display text-lg text-brand-charcoal uppercase font-bold mt-0.5">WhatsApp Chat</h3>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-4 leading-relaxed font-medium">
              Take a quick picture from your garden or attic of the damp patch and send it over. Ben will identify your tile layout and text back a quick estimation.
            </p>
            <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider mt-4 group-hover:underline flex items-center gap-1">
              <span>Open WhatsApp Message</span> &rarr;
            </div>
          </a>

          {/* Option 3: Response Speed */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm flex flex-col justify-between">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-brand-slate/10 rounded-xl text-brand-slate">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Our Commitment</span>
                <h3 className="font-display text-lg text-brand-charcoal uppercase font-bold mt-0.5">On-Site Speed Guarantee</h3>
              </div>
            </div>
            <p className="text-xs text-gray-600 mt-4 leading-relaxed font-medium">
              We live in South West Devon and operate an honest, neighborhood trade. No endless ticket dispatchers or desk receptionists. Ben handles his phone directly.
            </p>
            <div className="bg-brand-sand px-3 py-1.5 rounded-lg text-[11px] font-bold text-brand-slate flex items-center gap-1.5 w-fit mt-4 border border-gray-200">
              <span className="h-2 w-2 rounded-full bg-brand-success animate-ping"></span>
              <span>Currently taking calls</span>
            </div>
          </div>

        </div>
      </section>

      {/* 3. QUOTE REQUEST FORM & MAP SECTION */}
      <section className="py-12 max-w-7xl mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Quote Form Container (Left Column) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 md:p-8 border border-gray-100 shadow-sm space-y-6">
            
            {isSuccess ? (
              // Success feedback screen
              <div className="text-center py-12 space-y-6">
                <div className="w-16 h-16 bg-brand-success/10 rounded-full flex items-center justify-center text-brand-success mx-auto">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h2 className="font-display text-3xl font-black uppercase tracking-tight text-brand-charcoal">
                    Thank you! Quote Request Received
                  </h2>
                  <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Ben has received your roof repair request and any uploaded photos. He will review the details and phone you shortly at <strong className="text-brand-terracotta">{formData.phone}</strong>.
                  </p>
                </div>
                <div className="bg-brand-sand p-4 rounded-xl border border-gray-200 text-xs text-brand-slate max-w-sm mx-auto font-medium">
                  💡 <strong>What's next?</strong> Keep your phone handy. We usually call back within 1 hour for urgent requests.
                </div>
                <button
                  onClick={() => {
                    setIsSuccess(false);
                    setFormData({
                      name: '',
                      phone: '',
                      address: '',
                      postcode: '',
                      problemType: 'Leak Repair',
                      message: '',
                    });
                    setUploadedPhoto(null);
                  }}
                  className="bg-brand-charcoal text-white font-display text-xs uppercase tracking-wider font-bold px-6 py-3 rounded-lg"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              // Form Content
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="border-b border-gray-100 pb-4">
                  <h2 className="font-display text-2xl font-black uppercase tracking-tight text-brand-charcoal">
                    Get an Upfront Repair Quote
                  </h2>
                  <p className="text-xs text-gray-500 font-semibold">
                    Fill out our brief checklist below and Ben will contact you back with a fair, upfront price.
                  </p>
                </div>

                {/* Input Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="name" className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                      Your Full Name
                    </label>
                    <input 
                      type="text" 
                      id="name"
                      required
                      placeholder="e.g. Juliet Leonard"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-brand-sand rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    />
                    {errors.name && <p className="text-red-500 text-xs font-semibold">{errors.name}</p>}
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="phone" className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                      Contact Phone Number
                    </label>
                    <input 
                      type="tel" 
                      id="phone"
                      required
                      placeholder="e.g. 07835 375466"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-brand-sand rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    />
                    {errors.phone && <p className="text-red-500 text-xs font-semibold">{errors.phone}</p>}
                  </div>
                </div>

                {/* Postcode & Address */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label htmlFor="address" className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                      Property Address / Line 1 (Optional)
                    </label>
                    <input 
                      type="text" 
                      id="address"
                      placeholder="e.g. 12 High Street"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="w-full bg-brand-sand rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    />
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="postcode" className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                      Devon Postcode
                    </label>
                    <input 
                      type="text" 
                      id="postcode"
                      required
                      placeholder="e.g. TQ12 2HP"
                      value={formData.postcode}
                      onChange={(e) => setFormData({ ...formData, postcode: e.target.value })}
                      className="w-full bg-brand-sand rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                    />
                    {errors.postcode && <p className="text-red-500 text-xs font-semibold">{errors.postcode}</p>}
                  </div>
                </div>

                {/* Problem Type Dropdown */}
                <div className="space-y-1">
                  <label htmlFor="problemType" className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                    Roofing Problem Type
                  </label>
                  <select 
                    id="problemType"
                    value={formData.problemType}
                    onChange={(e) => setFormData({ ...formData, problemType: e.target.value })}
                    className="w-full bg-brand-sand rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta cursor-pointer font-medium"
                  >
                    {problemTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                {/* Interactive Drag & Drop Photo Upload */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-brand-slate uppercase tracking-wider flex justify-between items-center">
                    <span>Upload a Photo of the Problem (Optional)</span>
                    <span className="text-[10px] text-gray-400">JPG/PNG accepted</span>
                  </label>

                  <div 
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={triggerFileSelect}
                    className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                      isDragging 
                        ? 'border-brand-terracotta bg-brand-terracotta/5' 
                        : 'border-gray-200 bg-brand-sand hover:bg-gray-50'
                    }`}
                  >
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileChange}
                      accept="image/*"
                      className="hidden" 
                    />

                    {uploadedPhoto ? (
                      <div className="flex items-center gap-4 justify-left text-left">
                        <img 
                          src={uploadedPhoto.preview} 
                          alt="preview thumbnail" 
                          className="w-12 h-12 object-cover rounded-lg border border-gray-200 shadow-sm"
                          referrerPolicy="no-referrer"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-semibold text-brand-charcoal truncate max-w-xs">{uploadedPhoto.name}</p>
                          <p className="text-xs text-gray-500">{uploadedPhoto.size} &bull; <span className="text-brand-success font-bold">Ready to attach</span></p>
                        </div>
                        <button 
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedPhoto(null);
                          }}
                          className="text-xs font-bold text-brand-terracotta hover:underline"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Upload className="w-8 h-8 text-brand-slate mx-auto" />
                        <div className="text-xs font-bold text-brand-charcoal">
                          Drag and drop your photo here, or <span className="text-brand-terracotta underline">browse files</span>
                        </div>
                        <p className="text-[10px] text-gray-500 font-semibold">
                          Attaching a photo of the damp ceiling or slipping slate helps Ben quote much faster!
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Message Box */}
                <div className="space-y-1">
                  <label htmlFor="message" className="text-xs font-bold text-brand-slate uppercase tracking-wider">
                    Additional details / Description (Optional)
                  </label>
                  <textarea 
                    id="message"
                    rows={4}
                    placeholder="e.g. Slipped roof tile above the conservatory is hanging loose. There is a small wet damp spot appearing on the landing plaster ceiling when it rains hard."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-brand-sand rounded-xl border border-gray-200 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-terracotta"
                  />
                </div>

                {/* Submit button with tactile press and loader states */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-terracotta hover:bg-brand-terracotta/90 text-white font-display text-sm uppercase tracking-wider font-extrabold py-4 rounded-xl flex items-center justify-center gap-2 shadow hover:shadow-brand-terracotta/15 transition-all duration-150 active:scale-95 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                      <span>Sending details to Ben...</span>
                    </>
                  ) : (
                    <>
                      <FileCheck className="w-5 h-5" />
                      <span>Request My Free Quote</span>
                    </>
                  )}
                </button>

                <div className="text-center text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                  🔒 We never share your details or spam your phone. Strictly local trade assessment.
                </div>
              </form>
            )}

          </div>

          {/* Availability & Radius Map (Right Column) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Live indicator card */}
            <div className="bg-brand-charcoal text-white rounded-3xl p-6 border border-white/10 space-y-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                </span>
                <span className="font-display uppercase tracking-widest text-xs font-black text-emerald-300">
                  ON-CALL & TAKING DISPATCHES
                </span>
              </div>
              <h3 className="font-display text-2xl font-black uppercase tracking-tight">
                24-Hour Active Availability
              </h3>
              <p className="text-xs text-gray-300 leading-relaxed font-medium">
                Our tools are in the van, and matching slate tiles are in stock. If you have an emergency during strong South West winds, don't hesitate to dial at any hour of the night.
              </p>
              
              <div className="border-t border-white/10 pt-4 flex items-center gap-3">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Clock className="w-5 h-5 text-brand-terracotta" />
                </div>
                <div>
                  <span className="text-xs font-bold block text-white">Emergency Callout Speed</span>
                  <span className="text-[10px] text-gray-400">Within 1 hour dispatch target Devon-wide</span>
                </div>
              </div>
            </div>

            {/* Custom Interactive Map Representation */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-brand-terracotta" />
                <h3 className="font-display text-lg uppercase tracking-tight text-brand-charcoal font-bold">
                  Devon Dispatch Area
                </h3>
              </div>

              {/* Graphical representation of the map */}
              <div className="h-48 bg-brand-sand rounded-xl border border-gray-200 overflow-hidden relative flex items-center justify-center">
                
                {/* SVG mockup of South West England service area circle radius */}
                <svg className="absolute inset-0 w-full h-full text-brand-slate/15" fill="currentColor" viewBox="0 0 100 100" preserveAspectRatio="none">
                  {/* Subtle map shapes */}
                  <path d="M10,20 Q30,15 50,30 T90,20 T100,80 Q70,90 40,75 Z" opacity="0.4" />
                </svg>

                {/* Radar ripple representing service radius */}
                <div className="absolute w-24 h-24 bg-brand-terracotta/10 rounded-full animate-ping border border-brand-terracotta/20"></div>
                <div className="absolute w-16 h-16 bg-brand-terracotta/15 rounded-full border border-brand-terracotta/30"></div>
                
                {/* Newton Abbot Core Marker pin */}
                <div className="absolute flex flex-col items-center">
                  <div className="w-3.5 h-3.5 bg-brand-terracotta rounded-full border-2 border-white shadow-md"></div>
                  <span className="bg-brand-charcoal text-white font-display text-[9px] uppercase tracking-wider px-2 py-0.5 rounded shadow mt-1 font-bold">
                    JRN Newton Abbot Core
                  </span>
                </div>

                {/* Floating localities tags around radius */}
                <span className="absolute top-8 left-8 text-[9px] font-bold text-gray-500 uppercase">Exeter</span>
                <span className="absolute bottom-6 right-10 text-[9px] font-bold text-gray-500 uppercase">Torquay</span>
                <span className="absolute top-1/2 left-4 text-[9px] font-bold text-gray-500 uppercase">Tavistock</span>
                <span className="absolute bottom-12 left-16 text-[9px] font-bold text-gray-500 uppercase">Plymouth</span>

                <div className="absolute bottom-2.5 left-2.5 bg-brand-charcoal/80 text-white text-[9px] px-2 py-0.5 rounded backdrop-blur-sm">
                  📍 Devon Service Radius: 30 Miles
                </div>
              </div>

              <p className="text-[11px] text-gray-500 font-medium leading-relaxed">
                Our main dispatch operations are based in <strong>Newton Abbot</strong>. This allows us to serve the entire Exeter and Torbay radius extremely fast.
              </p>
            </div>

            {/* Final Testimonial Badge */}
            <div className="bg-brand-sand rounded-3xl p-6 border border-gray-200/60 space-y-4">
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <blockquote className="text-xs text-brand-charcoal italic leading-relaxed font-semibold">
                "Ben arrived early on a Sunday morning during torrential rain to tarp our ceiling leak. Extremely fast and very fair on price."
              </blockquote>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-brand-charcoal text-white rounded-full flex items-center justify-center font-display font-bold text-[10px]">
                  S
                </div>
                <div className="text-[10px]">
                  <cite className="not-italic font-display font-black uppercase tracking-tight text-brand-charcoal">
                    Sarah Jenkins
                  </cite>
                  <span className="text-gray-400 block text-[9px]">Exmouth homeowner</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
