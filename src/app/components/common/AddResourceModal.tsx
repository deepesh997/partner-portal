import React, { useState } from 'react';
import { X, Upload, FileText, Link as LinkIcon, AlertCircle } from 'lucide-react';

export interface ResourceData {
    id: string;
    type: 'file' | 'url';
    title: string;
    description: string;
    category: string;
    visibility: boolean;
    // If type === 'file'
    file?: File;
    fileName?: string;
    fileSize?: number;
    // If type === 'url'
    url?: string;
}

interface AddResourceModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (data: ResourceData) => void;
    productTitle: string;
    defaultTab?: 'sales-marketing' | 'license' | 'knowledge' | 'demo' | 'tour' | 'technical' | 'social' | 'release';
    isDarkMode: boolean;
}

export function AddResourceModal({
    isOpen,
    onClose,
    onAdd,
    productTitle,
    defaultTab = 'sales-marketing',
    isDarkMode
}: AddResourceModalProps) {
    const [resourceType, setResourceType] = useState<'file' | 'url'>('file');
    const [uploadFile, setUploadFile] = useState<File | null>(null);
    const [resourceUrl, setResourceUrl] = useState('');
    const [uploadTitle, setUploadTitle] = useState('');
    const [uploadDescription, setUploadDescription] = useState('');
    const [uploadCategory, setUploadCategory] = useState('');
    const [isVisibleToPartners, setIsVisibleToPartners] = useState(true);

    if (!isOpen) return null;

    const typeLabels: Record<string, string> = {
        'sales-marketing': 'Sales & Marketing Material',
        license: 'License & Pricing',
        knowledge: 'Knowledge Base Article',
        demo: 'Demo & Tour Content',
        tour: 'Product Tour Content',
        technical: 'Technical Documentation',
        social: 'Social Media Post',
        release: 'Release Notes'
    };

    const currentPlaceholder = {
        title: 'e.g., Q1 Product Catalog or Video Walkthrough',
        description: 'Provide a brief description of this resource and its intended use'
    };

    const handleAdd = () => {
        if ((resourceType === 'file' && !uploadFile) || (resourceType === 'url' && !resourceUrl.trim())) {
            return;
        }
        if (!uploadTitle.trim() || !uploadDescription.trim() || !uploadCategory.trim()) {
            return;
        }

        const newData: ResourceData = {
            id: Date.now().toString(),
            type: resourceType,
            title: uploadTitle.trim(),
            description: uploadDescription.trim(),
            category: uploadCategory,
            visibility: isVisibleToPartners,
        };

        if (resourceType === 'file' && uploadFile) {
            newData.file = uploadFile;
            newData.fileName = uploadFile.name;
            newData.fileSize = uploadFile.size;
        } else if (resourceType === 'url') {
            newData.url = resourceUrl.trim();
        }

        onAdd(newData);

        // Reset form after add
        setResourceType('file');
        setUploadFile(null);
        setResourceUrl('');
        setUploadTitle('');
        setUploadDescription('');
        setUploadCategory('');
        setIsVisibleToPartners(true);
        onClose();
    };

    const isUploadDisabled =
        (resourceType === 'file' && !uploadFile) ||
        (resourceType === 'url' && !resourceUrl.trim()) ||
        !uploadTitle.trim() ||
        !uploadDescription.trim() ||
        !uploadCategory.trim();

    return (
        <>
            <div
                className="fixed inset-0 bg-black/50 z-[60]"
                onClick={onClose}
            />
            <div className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl z-[70] ${isDarkMode ? 'bg-neutral-800 border border-neutral-700' : 'bg-white border border-slate-200'
                }`}>
                <div className="p-6">
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                        <div>
                            <h2 className={`text-xl font-semibold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                Add Resource: {typeLabels[defaultTab] || 'Material'}
                            </h2>
                            <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                {productTitle}
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-neutral-700 text-neutral-400' : 'hover:bg-slate-100 text-slate-600'
                                }`}
                        >
                            <X className="w-5 h-5" strokeWidth={1.5} />
                        </button>
                    </div>

                    {/* Form */}
                    <div className="space-y-5">
                        {/* Type Toggle */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                Resource Source *
                            </label>
                            <div className="flex gap-4">
                                <button
                                    onClick={() => setResourceType('file')}
                                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${resourceType === 'file'
                                        ? isDarkMode
                                            ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                                            : 'border-blue-600 bg-blue-50 text-blue-700'
                                        : isDarkMode
                                            ? 'border-neutral-700 hover:border-neutral-600 text-neutral-400'
                                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                                        }`}
                                >
                                    <FileText className="w-5 h-5" strokeWidth={1.5} />
                                    <span className="font-medium">File Upload</span>
                                </button>
                                <button
                                    onClick={() => setResourceType('url')}
                                    className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 transition-all ${resourceType === 'url'
                                        ? isDarkMode
                                            ? 'border-blue-500 bg-blue-500/10 text-blue-400'
                                            : 'border-blue-600 bg-blue-50 text-blue-700'
                                        : isDarkMode
                                            ? 'border-neutral-700 hover:border-neutral-600 text-neutral-400'
                                            : 'border-slate-200 hover:border-slate-300 text-slate-600'
                                        }`}
                                >
                                    <LinkIcon className="w-5 h-5" strokeWidth={1.5} />
                                    <span className="font-medium">External URL</span>
                                </button>
                            </div>
                        </div>

                        {/* Source Input */}
                        {resourceType === 'file' ? (
                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    File *
                                </label>
                                <div className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${isDarkMode
                                    ? 'border-neutral-600 hover:border-neutral-500 bg-neutral-900'
                                    : 'border-slate-300 hover:border-slate-400 bg-slate-50'
                                    }`}>
                                    <input
                                        type="file"
                                        id="resource-upload"
                                        className="hidden"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) setUploadFile(file);
                                        }}
                                    />
                                    <label htmlFor="resource-upload" className="cursor-pointer">
                                        {uploadFile ? (
                                            <div className="flex items-center justify-center gap-3">
                                                <FileText className={`w-8 h-8 ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`} strokeWidth={1.5} />
                                                <div className="text-left">
                                                    <p className={`font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                                        {uploadFile.name}
                                                    </p>
                                                    <p className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                                        {(uploadFile.size / 1024 / 1024).toFixed(2)} MB
                                                    </p>
                                                </div>
                                            </div>
                                        ) : (
                                            <>
                                                <Upload className={`w-10 h-10 mx-auto mb-3 ${isDarkMode ? 'text-neutral-500' : 'text-slate-400'}`} strokeWidth={1.5} />
                                                <p className={`text-sm font-medium mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                                    Click to upload or drag and drop
                                                </p>
                                                <p className={`text-xs ${isDarkMode ? 'text-neutral-500' : 'text-slate-500'}`}>
                                                    PDF, DOCX, PPTX, JPG, PNG, MP4, ZIP (max 50MB)
                                                </p>
                                            </>
                                        )}
                                    </label>
                                </div>
                            </div>
                        ) : (
                            <div>
                                <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                    URL *
                                </label>
                                <input
                                    type="url"
                                    value={resourceUrl}
                                    onChange={(e) => setResourceUrl(e.target.value)}
                                    placeholder="https://example.com/resource"
                                    className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                                        ? 'bg-neutral-900 border-neutral-600 text-white placeholder:text-neutral-500'
                                        : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                                        }`}
                                />
                            </div>
                        )}

                        {/* Category */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                Material Category *
                            </label>
                            <select
                                value={uploadCategory}
                                onChange={(e) => setUploadCategory(e.target.value)}
                                className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                                    ? 'bg-neutral-900 border-neutral-600 text-white'
                                    : 'bg-white border-slate-300 text-slate-900'
                                    }`}
                            >
                                <option value="">Select category...</option>
                                {defaultTab === 'sales-marketing' && (
                                    <>
                                        <optgroup label="Sales Material">
                                            <option value="catalog">Product Catalog</option>
                                            <option value="presentation">Sales Presentation</option>
                                            <option value="onesheet">One-Sheet</option>
                                            <option value="pricing">Pricing Guide</option>
                                            <option value="proposal">Proposal Template</option>
                                        </optgroup>
                                        <optgroup label="Marketing Material">
                                            <option value="brochure">Brochure</option>
                                            <option value="banner">Banner/Ad</option>
                                            <option value="email">Email Template</option>
                                            <option value="infographic">Infographic</option>
                                            <option value="casestudy">Case Study</option>
                                            <option value="social">Social Media Assets</option>
                                        </optgroup>
                                    </>
                                )}
                                {defaultTab === 'license' && (
                                    <>
                                        <option value="pricing">Pricing Details</option>
                                        <option value="terms">Terms & Conditions</option>
                                        <option value="eula">EULA</option>
                                    </>
                                )}
                                {defaultTab === 'knowledge' && (
                                    <>
                                        <option value="guide">User Guide</option>
                                        <option value="video">Video Tutorial</option>
                                        <option value="article">Help Article</option>
                                    </>
                                )}
                                {defaultTab === 'technical' && (
                                    <>
                                        <option value="specs">Technical Specification</option>
                                        <option value="api">API Documentation</option>
                                        <option value="architecture">System Architecture</option>
                                    </>
                                )}
                                {defaultTab === 'social' && (
                                    <>
                                        <option value="post">Social Post</option>
                                        <option value="video">Video Post</option>
                                        <option value="image">Image Asset</option>
                                    </>
                                )}
                                {defaultTab === 'release' && (
                                    <>
                                        <option value="major">Major Release</option>
                                        <option value="minor">Minor Update</option>
                                        <option value="patch">Patch Notes</option>
                                    </>
                                )}
                                <option value="other">Other</option>
                            </select>
                        </div>

                        {/* Title */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                Title *
                            </label>
                            <input
                                type="text"
                                value={uploadTitle}
                                onChange={(e) => setUploadTitle(e.target.value)}
                                placeholder={currentPlaceholder.title}
                                className={`w-full px-4 py-2.5 rounded-lg border text-sm ${isDarkMode
                                    ? 'bg-neutral-900 border-neutral-600 text-white placeholder:text-neutral-500'
                                    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                                    }`}
                            />
                        </div>

                        {/* Description */}
                        <div>
                            <label className={`block text-sm font-medium mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                Description *
                            </label>
                            <textarea
                                value={uploadDescription}
                                onChange={(e) => setUploadDescription(e.target.value)}
                                placeholder={currentPlaceholder.description}
                                rows={4}
                                className={`w-full px-4 py-2.5 rounded-lg border text-sm resize-none ${isDarkMode
                                    ? 'bg-neutral-900 border-neutral-600 text-white placeholder:text-neutral-500'
                                    : 'bg-white border-slate-300 text-slate-900 placeholder:text-slate-400'
                                    }`}
                            />
                        </div>

                        {/* Partner Visibility */}
                        <div className={`p-4 rounded-lg border ${isDarkMode ? 'bg-neutral-900 border-neutral-700' : 'bg-slate-50 border-slate-200'
                            }`}>
                            <label className="flex items-start gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={isVisibleToPartners}
                                    onChange={(e) => setIsVisibleToPartners(e.target.checked)}
                                    className="mt-0.5"
                                />
                                <div>
                                    <p className={`text-sm font-medium ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                                        Make available to partners
                                    </p>
                                    <p className={`text-xs mt-0.5 ${isDarkMode ? 'text-neutral-400' : 'text-slate-600'}`}>
                                        Partners will be able to view and download this material
                                    </p>
                                </div>
                            </label>
                        </div>

                        {/* Info Note */}
                        <div className={`p-3 rounded-lg text-xs ${isDarkMode ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-700'
                            }`}>
                            This material will be added to the product's {typeLabels[defaultTab]?.toLowerCase() || 'selected'} section and will be immediately available based on your visibility settings.
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 pt-2">
                            <button
                                onClick={onClose}
                                className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isDarkMode
                                    ? 'bg-neutral-700 text-white hover:bg-neutral-600'
                                    : 'bg-slate-100 text-slate-900 hover:bg-slate-200'
                                    }`}
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAdd}
                                disabled={isUploadDisabled}
                                className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-sm transition-colors ${isUploadDisabled
                                    ? isDarkMode
                                        ? 'bg-neutral-700 text-neutral-500 cursor-not-allowed'
                                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                                    : isDarkMode
                                        ? 'bg-white text-black hover:bg-neutral-200'
                                        : 'bg-black text-white hover:bg-gray-800'
                                    }`}
                            >
                                Add Resource
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
