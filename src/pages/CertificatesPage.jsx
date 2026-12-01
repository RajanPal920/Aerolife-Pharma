import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Award,
  ShieldCheck,
  FileCheck2,
  CheckCircle2,
  ExternalLink,
  ArrowRight,
  Sparkles,
  Building2,
  FileBadge,
  ChevronDown,
  FileText,
  MapPin,
  Clock,
  Stamp,
  Download,
  Eye,
  Maximize2,
  X,
  Layers
} from 'lucide-react';
import PartnershipBannerSection from '../components/PartnershipBannerSection';
import SEO from '../components/SEO';

export default function CertificatesPage() {
  const [activeGstPage, setActiveGstPage] = useState(0);
  const [modalDoc, setModalDoc] = useState(null); // { title, image, pdfUrl }
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const toggleFaq = (idx) => {
    setOpenFaqIdx(openFaqIdx === idx ? -1 : idx);
  };

  const gstPages = [
    {
      pageNo: 1,
      label: 'Page 1: Registration Certificate',
      shortLabel: 'Page 1',
      sub: 'Form GST REG-06 Statutory Registration',
      image: '/assets/certificates/gst-certificate-page-1.png'
    },
    {
      pageNo: 2,
      label: 'Page 2: Annexure A',
      shortLabel: 'Page 2 (Annexure A)',
      sub: 'Details of Principal Place of Business',
      image: '/assets/certificates/gst-certificate-page-2.png'
    },
    {
      pageNo: 3,
      label: 'Page 3: Annexure B',
      shortLabel: 'Page 3 (Annexure B)',
      sub: 'Details of Registered Proprietor',
      image: '/assets/certificates/gst-certificate-page-3.png'
    }
  ];

  const faqs = [
    {
      q: 'How can PCD partners and institutions verify the statutory Trademark of Aero Life Pharma?',
      a: 'Aero Life Pharma is officially registered with the Trade Marks Registry, Government of India, Mumbai under Trade Mark No. 4665534 in Class 5 (Medicinal and Pharmaceutical Preparations) pursuant to Section 23(2), Rule 56(1) of the Trade Marks Act, 1999 (Certificate No. 3333225). You can inspect and download the official Government certificate directly from this page.'
    },
    {
      q: 'Is Aero Life Pharma GST registered for commercial invoicing across India?',
      a: 'Yes. Aero Life Pharma holds a valid regular GST registration with GSTIN 27BFRPR0345L1ZV issued by the Government of India and Government of Maharashtra (Form GST REG-06) under the jurisdiction of the State Tax Officer, Thane Rural. This authorizes seamless, compliant commercial pharmaceutical billing and wholesale dispatches across all Indian states.'
    },
    {
      q: 'Can institutional buyers and PCD distributors request original verified copies for tender or hospital registration?',
      a: 'Yes. Authorized PCD franchise partners, government tender committees, and hospital purchasing boards can download authenticated PDF copies directly using the "View Certificate (PDF)" options on this page or request notarized verification sets by contacting our commercial compliance desk at +91 70451 47453.'
    }
  ];

  return (
    <div className="w-full bg-slate-50 min-h-screen font-sans text-slate-800 select-none">
      <SEO
        title="Certificates & Registrations | AeroLife Pharma"
        description="Verify official government registrations for AeroLife Pharma: Trademark Registration Certificate (Class 5, No. 4665534) and GST Registration Certificate (GSTIN 27BFRPR0345L1ZV)."
        canonicalUrl="/certificates"
      />
      
      {/* 
        ========================================================================
        1. UNIFIED STATUTORY HERO SECTION
        ========================================================================
      */}
      <section className="relative bg-[#102D4B] text-white pt-24 pb-36 sm:pt-32 sm:pb-48 lg:pt-36 lg:pb-52 min-h-[460px] sm:min-h-[520px] overflow-hidden flex flex-col justify-center">
        {/* Technical background grid */}
        <div className="absolute inset-0 opacity-10 bg-grid-pattern pointer-events-none" />

        {/* Brand color seam */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#00AEEF] via-[#ED1C24] to-[#00AEEF] z-20" />

        {/* Giant Watermark Typography */}
        <div 
          className="absolute -top-10 left-1/2 -translate-x-1/2 text-[120px] sm:text-[180px] lg:text-[220px] font-black text-white/[0.04] select-none pointer-events-none uppercase tracking-tighter leading-none z-10"
          aria-hidden="true"
        >
          CREDENTIALS
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full text-center">
          
          {/* Breadcrumb Navigation Centered */}
          <nav className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-300 mb-6 sm:mb-8" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-[#00AEEF] transition-colors">Home</Link>
            <span className="text-slate-400">/</span>
            <span className="text-[#00AEEF]">Official Certificates</span>
          </nav>

          {/* Centered Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#00AEEF] text-xs font-bold tracking-wide uppercase mb-5 shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00AEEF] animate-pulse" />
            <span>GOVERNMENT OF INDIA STATUTORY REGISTRATIONS</span>
          </div>

          {/* Centered Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.12] mb-5">
            AUTHENTIC STATUTORY <br />
            <span className="text-[#00AEEF]">REGISTRATIONS &amp; CERTIFICATES.</span>
          </h1>

          {/* Centered Subtext */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto mb-8">
            Official, verified Government of India statutory registrations for Aero Life Pharma. Displaying the authentic Trademark Registration Certificate and the official GST Registration Certificate.
          </p>

          {/* Quick Highlight Badges */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6 border-t border-white/15 text-xs font-semibold text-slate-300 max-w-2xl mx-auto">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#00AEEF]" />
              <span>Trade Mark No. <strong className="text-white">4665534</strong> (Class <strong className="text-[#00AEEF]">5</strong>)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>GSTIN: <strong className="text-white">27BFRPR0345L1ZV</strong></span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#ED1C24]" />
              <span>Govt of India Verified</span>
            </div>
          </div>

        </div>
      </section>

      {/* 
        ========================================================================
        2. DUAL OFFICIAL CERTIFICATES SHOWCASE
        Certificate 1: Trademark Registration Certificate
        Certificate 2: GST Registration Certificate (Form GST REG-06)
        ========================================================================
      */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 sm:-mt-20 relative z-30 mb-20">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* ==================================================================
              CERTIFICATE 1: AERO LIFE PHARMA TRADEMARK REGISTRATION CERTIFICATE
              ================================================================== */}
          <article className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:border-[#00AEEF]/50 group">
            
            {/* Header Badge */}
            <div className="bg-gradient-to-r from-[#102D4B] to-[#1B4D7E] text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#00AEEF]/20 text-[#00AEEF] flex items-center justify-center border border-[#00AEEF]/30 flex-shrink-0">
                  <Stamp className="w-5 h-5 text-[#00AEEF]" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#00AEEF] block">
                    CERTIFICATE 01 • STATUTORY TRADEMARK
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-white leading-tight">
                    Trademark Registration Certificate
                  </h2>
                </div>
              </div>
              <span className="text-[10.5px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full uppercase tracking-wider hidden sm:inline-block">
                Class 5 Registered
              </span>
            </div>

            {/* Document Image Preview Container */}
            <div className="p-6 sm:p-7 bg-slate-50/70 border-b border-slate-200">
              <div 
                className="relative bg-white rounded-2xl border-2 border-slate-200 shadow-md overflow-hidden cursor-pointer group/preview"
                onClick={() => setModalDoc({
                  title: 'Aero Life Pharma – Government of India Trademark Registration Certificate',
                  image: '/assets/certificates/trademark-certificate-page-1.png',
                  pdfUrl: '/documents/aerolife-pharma-tm-reg.pdf'
                })}
              >
                {/* Document Image */}
                <div className="aspect-[1/1.38] w-full overflow-hidden bg-slate-100 flex items-center justify-center relative">
                  <img
                    src="/assets/certificates/trademark-certificate-page-1.png"
                    alt="Aero Life Pharma Trademark Registration Certificate Government of India Class 5"
                    className="w-full h-full object-contain transition-transform duration-300 group-hover/preview:scale-[1.02]"
                    loading="lazy"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-[#102D4B]/0 group-hover/preview:bg-[#102D4B]/35 transition-colors duration-200 flex items-center justify-center">
                    <span className="opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#102D4B] text-xs font-bold shadow-lg">
                      <Maximize2 className="w-4 h-4 text-[#00AEEF]" />
                      <span>Click to Enlarge Preview</span>
                    </span>
                  </div>
                </div>

                {/* Document Footer Bar */}
                <div className="p-3 bg-white border-t border-slate-150 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5 text-slate-700">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>Official Seal • Trade Marks Registry Mumbai</span>
                  </span>
                  <span className="text-[#00AEEF] font-bold">Page 1 of 1</span>
                </div>
              </div>
            </div>

            {/* Verified Monograph Details Table */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#102D4B] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#00AEEF]" />
                  <span>Statutory Verification Details</span>
                </h3>

                <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-150 text-xs mb-5">
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Registration Authority:</span>
                    <span className="col-span-2 font-bold text-slate-800">Trade Marks Registry, Government of India, Mumbai</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">Trade Mark No.:</span>
                    <span className="col-span-2 font-black text-[#102D4B]">4665534</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Certificate No.:</span>
                    <span className="col-span-2 font-extrabold text-[#00AEEF]">3333225 (Form RG-2)</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">Statutory Class:</span>
                    <span className="col-span-2 font-bold text-emerald-700">Class 5 (Medicinal &amp; Pharmaceutical Preparations)</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Registered Proprietor:</span>
                    <span className="col-span-2 font-bold text-slate-800">RUPARAM RAIKA, Trading as: AEROLIFE PHARMA</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">Registration Date:</span>
                    <span className="col-span-2 font-medium text-slate-700">21/09/2020 (Sealed on 04/12/2023)</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Registered Address:</span>
                    <span className="col-span-2 font-medium text-slate-600 leading-snug">
                      Ground Floor, Shop No. 08, Laxmi Appartment-5482/8, Parmatma Nagar, Walvi, Vasai East, Thane, Maharashtra - 401208
                    </span>
                  </div>
                </div>

                {/* Key Legal Highlight */}
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  Under Section 23(2), Rule 56(1) of the Trade Marks Act, 1999, this statutory certificate guarantees full proprietary protection and exclusive brand authority for Aero Life Pharma formulations across India.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <a
                  href="/documents/aerolife-pharma-tm-reg.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#00AEEF] hover:bg-[#0097D1] shadow-md shadow-cyan-500/25 transition-all duration-200 active:scale-98"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Certificate (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white/80" />
                </a>

                <a
                  href="/documents/aerolife-pharma-tm-reg.pdf"
                  download="Aerolife_Pharma_Trademark_Certificate_Class_5.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#102D4B] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all duration-200 active:scale-98"
                  title="Download Official Trademark PDF"
                >
                  <Download className="w-4 h-4 text-[#00AEEF]" />
                  <span>Download</span>
                </a>
              </div>

            </div>

          </article>


          {/* ==================================================================
              CERTIFICATE 2: GOVERNMENT OF INDIA GST REGISTRATION CERTIFICATE
              ================================================================== */}
          <article className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:border-emerald-500/50 group">
            
            {/* Header Badge */}
            <div className="bg-gradient-to-r from-[#102D4B] to-[#154638] text-white p-5 sm:p-6 flex items-center justify-between border-b border-slate-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-400/30 flex-shrink-0">
                  <FileCheck2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400 block">
                    CERTIFICATE 02 • STATUTORY TAX REGISTRATION
                  </span>
                  <h2 className="text-base sm:text-lg font-black text-white leading-tight">
                    GST Registration Certificate
                  </h2>
                </div>
              </div>
              <span className="text-[10.5px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-2.5 py-1 rounded-full uppercase tracking-wider hidden sm:inline-block">
                Regular GSTIN Active
              </span>
            </div>

            {/* Document Image Preview Container with 3-Page Switcher */}
            <div className="p-6 sm:p-7 bg-slate-50/70 border-b border-slate-200">
              
              {/* Page Selection Tabs */}
              <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-1 scrollbar-none">
                {gstPages.map((pg, idx) => (
                  <button
                    key={pg.pageNo}
                    onClick={() => setActiveGstPage(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      activeGstPage === idx
                        ? 'bg-[#102D4B] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    <span>{pg.shortLabel}</span>
                  </button>
                ))}
              </div>

              {/* Clickable Document Image */}
              <div 
                className="relative bg-white rounded-2xl border-2 border-slate-200 shadow-md overflow-hidden cursor-pointer group/preview"
                onClick={() => setModalDoc({
                  title: `Aero Life Pharma – GST Registration Certificate (${gstPages[activeGstPage].label})`,
                  image: gstPages[activeGstPage].image,
                  pdfUrl: '/documents/aerolife-pharma-gst-reg.pdf'
                })}
              >
                <div className="aspect-[1/1.38] w-full overflow-hidden bg-slate-100 flex items-center justify-center relative">
                  <img
                    src={gstPages[activeGstPage].image}
                    alt={gstPages[activeGstPage].label}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover/preview:scale-[1.02]"
                    loading="lazy"
                  />
                  {/* Subtle hover overlay */}
                  <div className="absolute inset-0 bg-[#102D4B]/0 group-hover/preview:bg-[#102D4B]/35 transition-colors duration-200 flex items-center justify-center">
                    <span className="opacity-0 group-hover/preview:opacity-100 transition-opacity duration-200 inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white text-[#102D4B] text-xs font-bold shadow-lg">
                      <Maximize2 className="w-4 h-4 text-emerald-500" />
                      <span>Click to Enlarge Preview</span>
                    </span>
                  </div>
                </div>

                {/* Document Footer Bar */}
                <div className="p-3 bg-white border-t border-slate-150 flex items-center justify-between text-[11px] font-semibold text-slate-600">
                  <span className="flex items-center gap-1.5 text-slate-700 truncate mr-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span className="truncate">{gstPages[activeGstPage].sub}</span>
                  </span>
                  <span className="text-emerald-600 font-bold flex-shrink-0">Page {activeGstPage + 1} of 3</span>
                </div>
              </div>
            </div>

            {/* Verified Monograph Details Table */}
            <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-[#102D4B] uppercase tracking-wider mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-emerald-500" />
                  <span>Statutory GSTIN Specifications</span>
                </h3>

                <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-150 text-xs mb-5">
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Government Authority:</span>
                    <span className="col-span-2 font-bold text-slate-800">Government of India &amp; Maharashtra Goods &amp; Services Tax</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">GSTIN / Registration:</span>
                    <span className="col-span-2 font-black text-emerald-700 tracking-wide">27BFRPR0345L1ZV</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Statutory Form:</span>
                    <span className="col-span-2 font-extrabold text-slate-800">Form GST REG-06 [See Rule 10(1)]</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">Legal Name:</span>
                    <span className="col-span-2 font-bold text-slate-900">RUPARAM RAIKA</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Trade Name:</span>
                    <span className="col-span-2 font-bold text-[#102D4B]">AEROLIFE PHARMA</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">Constitution / Type:</span>
                    <span className="col-span-2 font-medium text-slate-700">Proprietorship • Regular Registration</span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5 bg-slate-50/50">
                    <span className="font-semibold text-slate-500">Approving Authority:</span>
                    <span className="col-span-2 font-medium text-slate-700">
                      State Tax Officer: Sanjay Sawant • THANE RURAL (Issued: 31/01/2019)
                    </span>
                  </div>
                  <div className="grid grid-cols-3 p-2.5">
                    <span className="font-semibold text-slate-500">Principal Place of Business:</span>
                    <span className="col-span-2 font-medium text-slate-600 leading-snug">
                      Ground Floor, Shop No.08, Laxmi Appartment-5482/8, Parmatma Nagar, Walvi, Vasai East, Thane, Maharashtra - 401208
                    </span>
                  </div>
                </div>

                {/* Key Legal Highlight */}
                <p className="text-xs text-slate-600 leading-relaxed mb-6">
                  Registered under the Maharashtra Goods and Services Tax Act, 2017 with liability effective from 03/07/2017. Authorizes statutory commercial invoicing, inter-state trade, and formal PCD distribution contracts.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
                <a
                  href="/documents/aerolife-pharma-gst-reg.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 shadow-md shadow-emerald-500/25 transition-all duration-200 active:scale-98"
                >
                  <Eye className="w-4 h-4" />
                  <span>View Certificate (PDF)</span>
                  <ExternalLink className="w-3.5 h-3.5 text-white/80" />
                </a>

                <a
                  href="/documents/aerolife-pharma-gst-reg.pdf"
                  download="Aerolife_Pharma_GST_Registration_Certificate.pdf"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold text-[#102D4B] bg-slate-100 hover:bg-slate-200 border border-slate-200 transition-all duration-200 active:scale-98"
                  title="Download Official GST Registration PDF"
                >
                  <Download className="w-4 h-4 text-emerald-600" />
                  <span>Download</span>
                </a>
              </div>

            </div>

          </article>

        </div>

      </section>

      {/* 
        ========================================================================
        3. HIGH-RES MODAL PREVIEW FOR INSTANT DOCUMENT INSPECTION
        ========================================================================
      */}
      {modalDoc && (
        <div 
          className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200"
          onClick={() => setModalDoc(null)}
        >
          <div 
            className="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 bg-[#102D4B] text-white flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2.5 truncate mr-3">
                <ShieldCheck className="w-5 h-5 text-[#00AEEF] flex-shrink-0" />
                <h3 className="text-sm sm:text-base font-bold text-white truncate">
                  {modalDoc.title}
                </h3>
              </div>
              <button
                onClick={() => setModalDoc(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
                aria-label="Close Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body with Zoomable Document Image */}
            <div className="p-4 sm:p-6 overflow-y-auto max-h-[calc(92vh-130px)] flex items-center justify-center bg-slate-100">
              <img
                src={modalDoc.image}
                alt={modalDoc.title}
                className="max-h-[75vh] w-auto object-contain rounded-xl shadow-lg border border-slate-300"
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 bg-white border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
              <span className="text-xs text-slate-500">
                Official Government of India Document Record
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={modalDoc.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold text-white bg-[#00AEEF] hover:bg-[#0097D1] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Full PDF in New Tab</span>
                </a>
                <button
                  onClick={() => setModalDoc(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 
        ========================================================================
        4. VERIFICATION FAQS
        ========================================================================
      */}
      <section className="py-14 sm:py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-4 h-[2px] bg-[#00AEEF] rounded-full" />
            <span className="text-xs font-bold text-[#00AEEF] tracking-widest uppercase">
              Statutory Verification
            </span>
            <span className="w-4 h-[2px] bg-[#ED1C24] rounded-full" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#102D4B]">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden transition-all duration-200"
            >
              <button
                onClick={() => toggleFaq(idx)}
                className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-[#102D4B] hover:text-[#00AEEF] transition-colors"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 transition-transform duration-200 flex-shrink-0 ${
                    openFaqIdx === idx ? 'rotate-180 text-[#00AEEF]' : ''
                  }`}
                />
              </button>
              {openFaqIdx === idx && (
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>

      </section>

      {/* 
        ========================================================================
        5. BOTTOM CTA BANNER
        ========================================================================
      */}
      <PartnershipBannerSection />

    </div>
  );
}
