import { useState } from 'react';
import { ArrowLeft, Upload, X, Plus, Search, Building2, User, Mail, Phone, Briefcase, DollarSign, Tag, Globe, MapPin, Package, FileText, AlertCircle, Circle, ChevronDown, CheckCircle } from 'lucide-react';

interface AddLeadProps {
  isDarkMode: boolean;
  onBack: () => void;
}

interface FileUpload {
  id: string;
  name: string;
  type: string;
  url?: string;
}

interface Company {
  id: string;
  name: string;
  industry: string;
  size: string;
  website: string;
}

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  title: string;
  companyId: string;
  companyName: string;
}

export function AddLead({ isDarkMode, onBack }: AddLeadProps) {
  const [activeTab, setActiveTab] = useState<'company' | 'contact' | 'requirement' | 'details'>('company');
  
  // Company Selection
  const [companySelectionMode, setCompanySelectionMode] = useState<'existing' | 'new'>('existing');
  const [selectedCompany, setSelectedCompany] = useState<Company | null>(null);
  const [companySearchQuery, setCompanySearchQuery] = useState('');
  const [showCompanyDropdown, setShowCompanyDropdown] = useState(false);
  
  // New Company Fields
  const [newCompanyName, setNewCompanyName] = useState('');
  const [newCompanyIndustry, setNewCompanyIndustry] = useState('');
  const [newCompanySize, setNewCompanySize] = useState('');
  const [newCompanyWebsite, setNewCompanyWebsite] = useState('');
  
  // Contact Selection
  const [contactSelectionMode, setContactSelectionMode] = useState<'existing' | 'new'>('existing');
  const [selectedContacts, setSelectedContacts] = useState<Contact[]>([]);
  const [contactSearchQuery, setContactSearchQuery] = useState('');
  const [showContactDropdown, setShowContactDropdown] = useState(false);
  
  // New Contact Fields
  const [newContactName, setNewContactName] = useState('');
  const [newContactEmail, setNewContactEmail] = useState('');
  const [newContactPhone, setNewContactPhone] = useState('');
  const [newContactTitle, setNewContactTitle] = useState('');
  
  // Requirement Details
  const [requirementName, setRequirementName] = useState('');
  const [productInterest, setProductInterest] = useState('');
  const [requirementDescription, setRequirementDescription] = useState('');
  const [requirementFiles, setRequirementFiles] = useState<FileUpload[]>([]);
  
  // Lead Details
  const [source, setSource] = useState('');
  const [stage, setStage] = useState('new');
  const [priority, setPriority] = useState('medium');
  const [estimatedValue, setEstimatedValue] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [notes, setNotes] = useState('');
  const [newTag, setNewTag] = useState('');
  
  // Mock existing companies (in real app, fetch from API)
  const existingCompanies: Company[] = [
    { id: 'c1', name: 'Acme Corporation', industry: 'Technology', size: '500-1000', website: 'www.acme.com' },
    { id: 'c2', name: 'TechStart Inc', industry: 'Software', size: '50-200', website: 'www.techstart.io' },
    { id: 'c3', name: 'Global Solutions Ltd', industry: 'Manufacturing', size: '1000+', website: 'www.globalsolutions.com' },
    { id: 'c4', name: 'Innovation Labs', industry: 'Technology', size: '10-50', website: 'www.innovationlabs.com' },
    { id: 'c5', name: 'Enterprise Systems Co', industry: 'Technology', size: '500-1000', website: 'www.entsystems.com' },
  ];
  
  // Mock existing contacts (in real app, fetch from API)
  const existingContacts: Contact[] = [
    { id: 'ct1', name: 'John Smith', email: 'john.smith@acme.com', phone: '+1 (555) 123-4567', title: 'CTO', companyId: 'c1', companyName: 'Acme Corporation' },
    { id: 'ct2', name: 'Emily Chen', email: 'emily@techstart.io', phone: '+1 (555) 234-5678', title: 'VP of Operations', companyId: 'c2', companyName: 'TechStart Inc' },
    { id: 'ct3', name: 'Robert Taylor', email: 'r.taylor@globalsolutions.com', phone: '+44 20 1234 5678', title: 'Director of IT', companyId: 'c3', companyName: 'Global Solutions Ltd' },
    { id: 'ct4', name: 'Lisa Anderson', email: 'lisa.a@innovationlabs.com', phone: '+61 2 1234 5678', title: 'CEO', companyId: 'c4', companyName: 'Innovation Labs' },
    { id: 'ct5', name: 'Michael Brown', email: 'm.brown@entsystems.com', phone: '+1 (555) 567-8901', title: 'VP Technology', companyId: 'c5', companyName: 'Enterprise Systems Co' },
  ];
  
  const industries = [
    'Technology',
    'Software',
    'Manufacturing',
    'Healthcare',
    'Financial Services',
    'Retail',
    'Education',
    'Construction',
    'Real Estate',
    'Professional Services',
    'Transportation',
    'Energy',
    'Telecommunications',
    'Media & Entertainment',
    'Hospitality',
    'Other'
  ];
  
  const companySizes = [
    '1-10',
    '11-50',
    '51-200',
    '201-500',
    '501-1000',
    '1000+'
  ];
  
  const sources = [
    'Website',
    'Referral',
    'LinkedIn',
    'Event',
    'Cold Outreach',
    'Partner',
    'Social Media',
    'Email Campaign',
    'Phone Call',
    'Other'
  ];
  
  const stages = [
    { id: 'new', label: 'New' },
    { id: 'contacted', label: 'Contacted' },
    { id: 'qualified', label: 'Qualified' },
    { id: 'proposal', label: 'Proposal' },
    { id: 'negotiation', label: 'Negotiation' },
    { id: 'nurturing', label: 'Nurturing' }
  ];
  
  const priorities = [
    { id: 'high', label: 'High', color: '#ef4444' },
    { id: 'medium', label: 'Medium', color: '#f59e0b' },
    { id: 'low', label: 'Low', color: '#3b82f6' }
  ];
  
  const productOptions = [
    'CRM Module',
    'Finance Module',
    'HR Module',
    'Sales Module',
    'Manufacturing Module',
    'Inventory Module',
    'Project Management',
    'Analytics Platform',
    'Full Suite',
    'Custom Solution'
  ];
  
  const regions = [
    'North America',
    'Europe',
    'APAC',
    'Latin America',
    'Middle East & Africa'
  ];
  
  const countries = [
    { name: 'United States', code: 'US' },
    { name: 'Canada', code: 'CA' },
    { name: 'United Kingdom', code: 'GB' },
    { name: 'Germany', code: 'DE' },
    { name: 'France', code: 'FR' },
    { name: 'Spain', code: 'ES' },
    { name: 'Italy', code: 'IT' },
    { name: 'Netherlands', code: 'NL' },
    { name: 'Australia', code: 'AU' },
    { name: 'Singapore', code: 'SG' },
    { name: 'Japan', code: 'JP' },
    { name: 'India', code: 'IN' },
    { name: 'China', code: 'CN' },
    { name: 'Mexico', code: 'MX' },
    { name: 'Brazil', code: 'BR' }
  ];
  
  const owners = [
    'Sarah Johnson',
    'Mike Davis'
  ];
  
  const filteredCompanies = existingCompanies.filter(company =>
    company.name.toLowerCase().includes(companySearchQuery.toLowerCase()) ||
    company.industry.toLowerCase().includes(companySearchQuery.toLowerCase())
  );
  
  const filteredContacts = existingContacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(contactSearchQuery.toLowerCase()) ||
      contact.email.toLowerCase().includes(contactSearchQuery.toLowerCase()) ||
      contact.title.toLowerCase().includes(contactSearchQuery.toLowerCase());
    
    // If company is selected, filter contacts by company
    if (selectedCompany) {
      return matchesSearch && contact.companyId === selectedCompany.id;
    }
    
    return matchesSearch;
  });
  
  const handleFileUpload = (file: File) => {
    const newFile: FileUpload = {
      id: Date.now().toString(),
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file)
    };
    
    setRequirementFiles([...requirementFiles, newFile]);
  };
  
  const handleRemoveFile = (fileId: string) => {
    setRequirementFiles(requirementFiles.filter(f => f.id !== fileId));
  };
  
  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };
  
  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };
  
  const handleSubmit = () => {
    console.log('Submit lead');
    onBack();
  };
  
  const tabs = [
    { id: 'company', label: 'Company' },
    { id: 'contact', label: 'Contact' },
    { id: 'requirement', label: 'Requirement' },
    { id: 'details', label: 'Lead Details' },
  ];
  
  return (
    <div className={`flex-1 h-full overflow-auto ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-50'}`}>
      <div className="max-w-5xl mx-auto px-8 py-6">
        {/* Header */}
        <div className={`flex items-center justify-between mb-6`}>
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className={`p-2 rounded-lg transition-colors ${
                isDarkMode
                  ? 'hover:bg-neutral-800 text-neutral-400'
                  : 'hover:bg-slate-100 text-slate-500'
              }`}
            >
              <ArrowLeft className="w-5 h-5" strokeWidth={1.5} />
            </button>
            <div>
              <h1 className={`text-xl font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                Add New Lead
              </h1>
              <p className={`text-sm mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                Create a new lead in your sales pipeline
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 relative">
            <button
              onClick={onBack}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                  : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
              }`}
            >
              Cancel
            </button>
            <button
              onClick={handleSubmit}
              className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isDarkMode
                  ? 'bg-white text-black hover:bg-neutral-200'
                  : 'bg-black text-white hover:bg-gray-800'
              }`}
            >
              Add Lead
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className={`mb-6 border-b ${isDarkMode ? 'border-neutral-800' : 'border-slate-200'} overflow-x-auto`}>
          <div className="flex items-center gap-1 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-sm font-medium transition-colors relative whitespace-nowrap ${
                  activeTab === tab.id
                    ? isDarkMode
                      ? 'text-white'
                      : 'text-slate-900'
                    : isDarkMode
                    ? 'text-neutral-500 hover:text-neutral-300'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${isDarkMode ? 'bg-white' : 'bg-black'}`} />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className={`rounded-xl border ${
          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
        } p-6`}>
          
          {/* Company Tab */}
          {activeTab === 'company' && (
            <div className="space-y-6">
              {/* Selection Mode Toggle */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Company <span className="text-red-500">*</span>
                </label>
                <div className={`flex gap-2 p-1 rounded-lg inline-flex ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-100'}`}>
                  <button
                    onClick={() => setCompanySelectionMode('existing')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      companySelectionMode === 'existing'
                        ? isDarkMode
                          ? 'bg-neutral-700 text-white'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isDarkMode
                        ? 'text-neutral-400'
                        : 'text-slate-600'
                    }`}
                  >
                    Existing Company
                  </button>
                  <button
                    onClick={() => setCompanySelectionMode('new')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      companySelectionMode === 'new'
                        ? isDarkMode
                          ? 'bg-neutral-700 text-white'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isDarkMode
                        ? 'text-neutral-400'
                        : 'text-slate-600'
                    }`}
                  >
                    New Company
                  </button>
                </div>
              </div>

              {companySelectionMode === 'existing' ? (
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Search & Select Company
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                      <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                    </div>
                    <input
                      type="text"
                      value={companySearchQuery}
                      onChange={(e) => setCompanySearchQuery(e.target.value)}
                      onFocus={() => setShowCompanyDropdown(true)}
                      placeholder="Search by company name or industry..."
                      className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      } focus:outline-none focus:ring-2 ${
                        isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                      }`}
                    />
                    
                    {showCompanyDropdown && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setShowCompanyDropdown(false)}
                        />
                        <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg border shadow-lg z-20 max-h-64 overflow-y-auto ${
                          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                        }`}>
                          <div className="p-2">
                            {filteredCompanies.length > 0 ? (
                              filteredCompanies.map((company) => (
                                <button
                                  key={company.id}
                                  onClick={() => {
                                    setSelectedCompany(company);
                                    setCompanySearchQuery(company.name);
                                    setShowCompanyDropdown(false);
                                  }}
                                  className={`w-full text-left px-3 py-2.5 rounded-md transition-colors ${
                                    isDarkMode
                                      ? 'hover:bg-neutral-900'
                                      : 'hover:bg-slate-50'
                                  }`}
                                >
                                  <div className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    {company.name}
                                  </div>
                                  <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                    {company.industry} • {company.size} employees
                                  </div>
                                </button>
                              ))
                            ) : (
                              <div className={`px-3 py-8 text-center text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                No companies found
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {selectedCompany && (
                    <div className={`mt-3 p-4 rounded-lg border ${
                      isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                    }`}>
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
                            <Building2 className={`w-5 h-5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          </div>
                          <div>
                            <h3 className={`font-semibold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                              {selectedCompany.name}
                            </h3>
                            <p className={`text-sm mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                              {selectedCompany.industry}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            setSelectedCompany(null);
                            setCompanySearchQuery('');
                          }}
                          className={`p-1 rounded transition-colors ${
                            isDarkMode
                              ? 'hover:bg-neutral-800 text-neutral-400'
                              : 'hover:bg-slate-200 text-slate-500'
                          }`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                          <span className={`${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Size:</span>
                          <span className={`ml-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>{selectedCompany.size} employees</span>
                        </div>
                        <div>
                          <span className={`${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>Website:</span>
                          <span className={`ml-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>{selectedCompany.website}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={newCompanyName}
                      onChange={(e) => setNewCompanyName(e.target.value)}
                      placeholder="Enter company name"
                      className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      } focus:outline-none focus:ring-2 ${
                        isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                      }`}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Industry
                      </label>
                      <select
                        value={newCompanyIndustry}
                        onChange={(e) => setNewCompanyIndustry(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        } focus:outline-none focus:ring-2 ${
                          isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                      >
                        <option value="">Select industry</option>
                        {industries.map(industry => (
                          <option key={industry} value={industry}>{industry}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Company Size
                      </label>
                      <select
                        value={newCompanySize}
                        onChange={(e) => setNewCompanySize(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700 text-white'
                            : 'bg-white border-slate-200 text-slate-900'
                        } focus:outline-none focus:ring-2 ${
                          isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                      >
                        <option value="">Select size</option>
                        {companySizes.map(size => (
                          <option key={size} value={size}>{size} employees</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div>
                    <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                      Website
                    </label>
                    <div className="relative">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2">
                        <Globe className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                      </div>
                      <input
                        type="text"
                        value={newCompanyWebsite}
                        onChange={(e) => setNewCompanyWebsite(e.target.value)}
                        placeholder="www.example.com"
                        className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                            : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } focus:outline-none focus:ring-2 ${
                          isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* Contact Tab */}
          {activeTab === 'contact' && (
            <div className="space-y-6">
              {!selectedCompany && companySelectionMode === 'existing' && (
                <div className={`p-4 rounded-lg border flex items-start gap-3 ${
                  isDarkMode ? 'bg-amber-500/10 border-amber-500/20' : 'bg-amber-50 border-amber-200'
                }`}>
                  <AlertCircle className={`w-5 h-5 flex-shrink-0 mt-0.5 ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`} strokeWidth={1.5} />
                  <div>
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-amber-300' : 'text-amber-900'}`}>
                      Company Required
                    </p>
                    <p className={`text-sm mt-1 ${isDarkMode ? 'text-amber-400' : 'text-amber-700'}`}>
                      Please select a company first to view or add contacts.
                    </p>
                  </div>
                </div>
              )}

              {/* Selection Mode Toggle */}
              <div>
                <label className={`block text-sm font-medium mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Contact Person(s) <span className="text-red-500">*</span>
                </label>
                <div className={`flex gap-2 p-1 rounded-lg inline-flex ${isDarkMode ? 'bg-neutral-900' : 'bg-slate-100'}`}>
                  <button
                    onClick={() => setContactSelectionMode('existing')}
                    disabled={!selectedCompany && companySelectionMode === 'existing'}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      contactSelectionMode === 'existing'
                        ? isDarkMode
                          ? 'bg-neutral-700 text-white'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isDarkMode
                        ? 'text-neutral-400'
                        : 'text-slate-600'
                    } ${
                      (!selectedCompany && companySelectionMode === 'existing') ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                  >
                    Existing Contact
                  </button>
                  <button
                    onClick={() => setContactSelectionMode('new')}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      contactSelectionMode === 'new'
                        ? isDarkMode
                          ? 'bg-neutral-700 text-white'
                          : 'bg-white text-slate-900 shadow-sm'
                        : isDarkMode
                        ? 'text-neutral-400'
                        : 'text-slate-600'
                    }`}
                  >
                    New Contact
                  </button>
                </div>
              </div>

              {contactSelectionMode === 'existing' ? (
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                    Search & Select Contact(s)
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 z-10">
                      <Search className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                    </div>
                    <input
                      type="text"
                      value={contactSearchQuery}
                      onChange={(e) => setContactSearchQuery(e.target.value)}
                      onFocus={() => setShowContactDropdown(true)}
                      placeholder="Search by name, email, or title..."
                      disabled={!selectedCompany && companySelectionMode === 'existing'}
                      className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      } focus:outline-none focus:ring-2 ${
                        isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                      } ${
                        (!selectedCompany && companySelectionMode === 'existing') ? 'opacity-50 cursor-not-allowed' : ''
                      }`}
                    />
                    
                    {showContactDropdown && (selectedCompany || companySelectionMode === 'new') && (
                      <>
                        <div 
                          className="fixed inset-0 z-10" 
                          onClick={() => setShowContactDropdown(false)}
                        />
                        <div className={`absolute top-full left-0 right-0 mt-1 rounded-lg border shadow-lg z-20 max-h-64 overflow-y-auto ${
                          isDarkMode ? 'bg-neutral-800 border-neutral-700' : 'bg-white border-slate-200'
                        }`}>
                          <div className="p-2">
                            {filteredContacts.length > 0 ? (
                              filteredContacts.map((contact) => {
                                const isSelected = selectedContacts.some(c => c.id === contact.id);
                                return (
                                  <button
                                    key={contact.id}
                                    onClick={() => {
                                      if (isSelected) {
                                        setSelectedContacts(selectedContacts.filter(c => c.id !== contact.id));
                                      } else {
                                        setSelectedContacts([...selectedContacts, contact]);
                                      }
                                    }}
                                    className={`w-full text-left px-3 py-2.5 rounded-md transition-colors flex items-start justify-between ${
                                      isDarkMode
                                        ? 'hover:bg-neutral-900'
                                        : 'hover:bg-slate-50'
                                    }`}
                                  >
                                    <div className="flex-1">
                                      <div className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                        {contact.name}
                                      </div>
                                      <div className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                        {contact.title} • {contact.email}
                                      </div>
                                    </div>
                                    {isSelected && (
                                      <CheckCircle className={`w-4 h-4 flex-shrink-0 ml-2 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={2} />
                                    )}
                                  </button>
                                );
                              })
                            ) : (
                              <div className={`px-3 py-8 text-center text-sm ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                No contacts found
                              </div>
                            )}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                  
                  {selectedContacts.length > 0 && (
                    <div className="mt-3 space-y-2">
                      <p className={`text-sm font-medium ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                        Selected Contacts ({selectedContacts.length})
                      </p>
                      {selectedContacts.map((contact) => (
                        <div
                          key={contact.id}
                          className={`p-3 rounded-lg border flex items-start justify-between ${
                            isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className={`p-2 rounded-lg ${isDarkMode ? 'bg-neutral-800' : 'bg-white'}`}>
                              <User className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                            </div>
                            <div>
                              <h4 className={`font-medium text-sm ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                {contact.name}
                              </h4>
                              <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                {contact.title}
                              </p>
                              <p className={`text-xs mt-1 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {contact.email} • {contact.phone}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => setSelectedContacts(selectedContacts.filter(c => c.id !== contact.id))}
                            className={`p-1 rounded transition-colors ${
                              isDarkMode
                                ? 'hover:bg-neutral-800 text-neutral-400'
                                : 'hover:bg-slate-200 text-slate-500'
                            }`}
                          >
                            <X className="w-4 h-4" strokeWidth={1.5} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={newContactName}
                        onChange={(e) => setNewContactName(e.target.value)}
                        placeholder="Enter full name"
                        className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                            : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } focus:outline-none focus:ring-2 ${
                          isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                        }`}
                      />
                    </div>
                    
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Job Title
                      </label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                          <Briefcase className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        </div>
                        <input
                          type="text"
                          value={newContactTitle}
                          onChange={(e) => setNewContactTitle(e.target.value)}
                          placeholder="e.g., CEO, CTO"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                            isDarkMode
                              ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Email <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                          <Mail className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        </div>
                        <input
                          type="email"
                          value={newContactEmail}
                          onChange={(e) => setNewContactEmail(e.target.value)}
                          placeholder="email@example.com"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                            isDarkMode
                              ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                          }`}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                        Phone
                      </label>
                      <div className="relative">
                        <div className="absolute left-3 top-1/2 -translate-y-1/2">
                          <Phone className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                        </div>
                        <input
                          type="tel"
                          value={newContactPhone}
                          onChange={(e) => setNewContactPhone(e.target.value)}
                          placeholder="+1 (555) 123-4567"
                          className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                            isDarkMode
                              ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                              : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                          } focus:outline-none focus:ring-2 ${
                            isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                          }`}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          
          {/* Requirement Tab */}
          {activeTab === 'requirement' && (
            <div className="space-y-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Requirement Name
                </label>
                <input
                  type="text"
                  value={requirementName}
                  onChange={(e) => setRequirementName(e.target.value)}
                  placeholder="e.g., Need ERP solution for manufacturing"
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                />
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Product Interest
                </label>
                <select
                  value={productInterest}
                  onChange={(e) => setProductInterest(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white'
                      : 'bg-white border-slate-200 text-slate-900'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                >
                  <option value="">Select product</option>
                  {productOptions.map(product => (
                    <option key={product} value={product}>{product}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Description
                </label>
                <textarea
                  value={requirementDescription}
                  onChange={(e) => setRequirementDescription(e.target.value)}
                  rows={4}
                  placeholder="Describe the customer's needs and requirements..."
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                />
              </div>
              
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className={`block text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Requirement Documents
                  </label>
                  <label className={`cursor-pointer px-3 py-1.5 rounded-lg text-xs font-medium transition-colors flex items-center gap-1.5 ${
                    isDarkMode
                      ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 border border-neutral-700'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                  }`}>
                    <Upload className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Upload
                    <input
                      type="file"
                      multiple
                      className="hidden"
                      onChange={(e) => {
                        const files = Array.from(e.target.files || []);
                        files.forEach(file => handleFileUpload(file));
                      }}
                    />
                  </label>
                </div>
                
                {requirementFiles.length > 0 && (
                  <div className="space-y-2">
                    {requirementFiles.map((file) => (
                      <div
                        key={file.id}
                        className={`flex items-center justify-between p-3 rounded-lg border ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700'
                            : 'bg-slate-50 border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <FileText className={`w-4 h-4 ${isDarkMode ? 'text-neutral-400' : 'text-slate-500'}`} strokeWidth={1.5} />
                          <span className={`text-sm ${isDarkMode ? 'text-neutral-300' : 'text-slate-700'}`}>
                            {file.name}
                          </span>
                        </div>
                        <button
                          onClick={() => handleRemoveFile(file.id)}
                          className={`p-1 rounded transition-colors ${
                            isDarkMode
                              ? 'hover:bg-neutral-800 text-neutral-400'
                              : 'hover:bg-slate-200 text-slate-500'
                          }`}
                        >
                          <X className="w-4 h-4" strokeWidth={1.5} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
          
          {/* Lead Details Tab */}
          {activeTab === 'details' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Source <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={source}
                    onChange={(e) => setSource(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  >
                    <option value="">Select source</option>
                    {sources.map(source => (
                      <option key={source} value={source}>{source}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Stage
                  </label>
                  <select
                    value={stage}
                    onChange={(e) => setStage(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  >
                    {stages.map(stage => (
                      <option key={stage.id} value={stage.id}>{stage.label}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Priority
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  >
                    {priorities.map(priority => (
                      <option key={priority.id} value={priority.id}>{priority.label}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Estimated Value
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                      <DollarSign className={`w-4 h-4 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                    </div>
                    <input
                      type="number"
                      value={estimatedValue}
                      onChange={(e) => setEstimatedValue(e.target.value)}
                      placeholder="0"
                      min="0"
                      className={`w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm ${
                        isDarkMode
                          ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                          : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                      } focus:outline-none focus:ring-2 ${
                        isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                      }`}
                    />
                  </div>
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Assigned To <span className="text-red-500">*</span>
                </label>
                <select
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white'
                      : 'bg-white border-slate-200 text-slate-900'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                >
                  <option value="">Select team member</option>
                  {owners.map(owner => (
                    <option key={owner} value={owner}>{owner}</option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Region <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  >
                    <option value="">Select region</option>
                    {regions.map(region => (
                      <option key={region} value={region}>{region}</option>
                    ))}
                  </select>
                </div>
                
                <div>
                  <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                    Country <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white'
                        : 'bg-white border-slate-200 text-slate-900'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  >
                    <option value="">Select country</option>
                    {countries.map(country => (
                      <option key={country.code} value={country.name}>{country.name}</option>
                    ))}
                  </select>
                </div>
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Tags
                </label>
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddTag();
                      }
                    }}
                    placeholder="Add a tag..."
                    className={`flex-1 px-4 py-2.5 rounded-lg border text-sm ${
                      isDarkMode
                        ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                    } focus:outline-none focus:ring-2 ${
                      isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                    }`}
                  />
                  <button
                    onClick={handleAddTag}
                    className={`px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      isDarkMode
                        ? 'bg-neutral-700 text-white hover:bg-neutral-600 border border-neutral-600'
                        : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
                    }`}
                  >
                    Add
                  </button>
                </div>
                
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <span
                        key={index}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
                          isDarkMode
                            ? 'bg-neutral-900 border-neutral-700 text-neutral-300'
                            : 'bg-slate-50 border-slate-200 text-slate-700'
                        }`}
                      >
                        <Tag className="w-3 h-3" strokeWidth={1.5} />
                        {tag}
                        <button
                          onClick={() => handleRemoveTag(tag)}
                          className={`hover:opacity-70 transition-opacity`}
                        >
                          <X className="w-3 h-3" strokeWidth={2} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                  Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={4}
                  placeholder="Add any additional notes about this lead..."
                  className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${
                    isDarkMode
                      ? 'bg-neutral-900 border-neutral-700 text-white placeholder-neutral-500'
                      : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                  } focus:outline-none focus:ring-2 ${
                    isDarkMode ? 'focus:ring-neutral-600' : 'focus:ring-slate-300'
                  }`}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
