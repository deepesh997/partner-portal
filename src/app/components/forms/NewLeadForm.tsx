import React, { useState } from 'react';
import { X, Building2, User, Mail, Phone, Briefcase, DollarSign, Tag, Globe, MapPin } from 'lucide-react';

interface NewLeadFormProps {
  isDarkMode: boolean;
  onClose: () => void;
  onSubmit: (leadData: any) => void;
}

export function NewLeadForm({ isDarkMode, onClose, onSubmit }: NewLeadFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    title: '',
    source: '',
    stage: 'new',
    priority: 'medium',
    value: '',
    region: '',
    country: '',
    industry: '',
    companySize: '',
    website: '',
    requirementName: '',
    productInterest: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const leadData = {
      id: `L${String(Date.now()).slice(-3)}`,
      leadNumber: `TEMP/${new Date().getMonth() + 1}${new Date().getDate()}/${String(Date.now()).slice(-4)}`,
      ...formData,
      value: parseInt(formData.value) || 0,
      assignedTo: 'Unassigned',
      createdDate: new Date().toISOString().split('T')[0],
      lockStartDate: new Date().toISOString().split('T')[0],
      lockPeriodDays: 90,
      lockExtensionDays: 0,
      lastActivity: 'Just now',
      tags: [],
      score: 50,
      company: {
        industry: formData.industry,
        size: formData.companySize,
        website: formData.website
      },
      countryCode: 'US'
    };
    onSubmit(leadData);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-50" onClick={onClose} />
      <div className={`fixed inset-y-0 right-0 w-full max-w-2xl z-50 ${isDarkMode ? 'bg-neutral-900' : 'bg-white'} shadow-xl overflow-y-auto`}>
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
              Add New Lead
            </h2>
            <button
              onClick={onClose}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode ? 'hover:bg-neutral-800 text-neutral-400' : 'hover:bg-slate-100 text-slate-500'
              }`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Company Information */}
            <div>
              <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Company Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Company Name *
                  </label>
                  <div className="relative">
                    <Building2 className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="Enter company name"
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Industry
                  </label>
                  <input
                    type="text"
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDarkMode 
                        ? 'bg-neutral-800 border-neutral-700 text-white' 
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                    placeholder="e.g., Technology"
                  />
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Company Size
                  </label>
                  <input
                    type="text"
                    value={formData.companySize}
                    onChange={(e) => setFormData({ ...formData, companySize: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDarkMode 
                        ? 'bg-neutral-800 border-neutral-700 text-white' 
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                    placeholder="e.g., 50-200"
                  />
                </div>
                <div className="col-span-2">
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Website
                  </label>
                  <div className="relative">
                    <Globe className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      value={formData.website}
                      onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="www.example.com"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Person */}
            <div>
              <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Contact Person
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      required
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="John Smith"
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Title
                  </label>
                  <div className="relative">
                    <Briefcase className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="CTO"
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Email *
                  </label>
                  <div className="relative">
                    <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="john@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Lead Details */}
            <div>
              <h3 className={`text-sm font-medium mb-3 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                Lead Details
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Source
                  </label>
                  <input
                    type="text"
                    value={formData.source}
                    onChange={(e) => setFormData({ ...formData, source: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDarkMode 
                        ? 'bg-neutral-800 border-neutral-700 text-white' 
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                    placeholder="Website, Referral, etc."
                  />
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Estimated Value
                  </label>
                  <div className="relative">
                    <DollarSign className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="number"
                      value={formData.value}
                      onChange={(e) => setFormData({ ...formData, value: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="45000"
                    />
                  </div>
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Region
                  </label>
                  <input
                    type="text"
                    value={formData.region}
                    onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDarkMode 
                        ? 'bg-neutral-800 border-neutral-700 text-white' 
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                    placeholder="North America"
                  />
                </div>
                <div>
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Country
                  </label>
                  <div className="relative">
                    <MapPin className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} />
                    <input
                      type="text"
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className={`w-full pl-10 pr-3 py-2 rounded-lg border ${
                        isDarkMode 
                          ? 'bg-neutral-800 border-neutral-700 text-white' 
                          : 'bg-white border-slate-200 text-slate-900'
                      }`}
                      placeholder="United States"
                    />
                  </div>
                </div>
                <div className="col-span-2">
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Requirement Name
                  </label>
                  <input
                    type="text"
                    value={formData.requirementName}
                    onChange={(e) => setFormData({ ...formData, requirementName: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDarkMode 
                        ? 'bg-neutral-800 border-neutral-700 text-white' 
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                    placeholder="Enterprise ERP Solution"
                  />
                </div>
                <div className="col-span-2">
                  <label className={`block text-xs mb-1.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                    Product Interest
                  </label>
                  <input
                    type="text"
                    value={formData.productInterest}
                    onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                    className={`w-full px-3 py-2 rounded-lg border ${
                      isDarkMode 
                        ? 'bg-neutral-800 border-neutral-700 text-white' 
                        : 'bg-white border-slate-200 text-slate-900'
                    }`}
                    placeholder="Financial Management, HR Suite"
                  />
                </div>
              </div>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'}">
              <button
                type="button"
                onClick={onClose}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                Cancel
              </button>
              <button
                type="submit"
                className={`px-4 py-2 rounded-lg transition-colors ${
                  isDarkMode
                    ? 'bg-white text-black hover:bg-neutral-200'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                Add Lead
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
