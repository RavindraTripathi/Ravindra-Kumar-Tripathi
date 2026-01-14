
import { Listing } from './types';

export const MOCK_DATA: Listing[] = [
  {
    id: 'upsc-civil-services-2026',
    category: 'Jobs',
    title: 'UPSC Civil Services (Preliminary) Examination, 2026: Official Notification & Application Portal',
    organization: 'Union Public Service Commission (UPSC)',
    releaseDate: '2026-01-14',
    description: 'The official notification for Civil Services Prelims 2026 has been released. Candidates can apply via the UPSC OTR portal.',
    applyLink: 'https://upsconline.nic.in',
    pdfLink: 'https://upsc.gov.in',
    isNew: true,
    jobType: 'Central',
    qualification: ['Graduate']
  },
  {
    id: 'ibps-crp-clerk-xv',
    category: 'AdmitCards',
    title: 'Common Recruitment Process for Clerks (CRP CLERKS-XV): Download Preliminary Exam Call Letters',
    organization: 'Institute of Banking Personnel Selection (IBPS)',
    releaseDate: '2026-01-14',
    description: 'Call letters for the Preliminary Examination for CRP Clerks-XV are now available for download.',
    applyLink: 'https://www.ibps.in',
    pdfLink: 'https://www.ibps.in',
    isNew: true,
    jobType: 'Central'
  },
  {
    id: 'ssc-cgl-2025-corrigendum',
    category: 'Results',
    title: 'Combined Graduate Level Examination, 2025 (Tier-I): Corrigendum to Result Write-up No. HQ-C11018/5/2025-C-1',
    organization: 'Staff Selection Commission (SSC)',
    releaseDate: '2026-01-14',
    description: 'Official corrigendum regarding the CGL 2025 Tier-I result write-up. Candidates are advised to check the official notice board for details.',
    applyLink: 'https://ssc.gov.in',
    pdfLink: 'https://ssc.gov.in',
    isNew: true,
    jobType: 'Central'
  },
  {
    id: 'nta-jee-main-2026-session1',
    category: 'AnswerKeys',
    title: 'JEE (Main) - 2026 Session 1: Display of Provisional Answer Keys and Recorded Response Sheets',
    organization: 'National Testing Agency (NTA)',
    releaseDate: '2026-01-13',
    description: 'NTA has uploaded the Provisional Answer Keys for JEE Main 2026 Session 1. Challenge window is now open.',
    applyLink: 'https://jeemain.nta.nic.in',
    pdfLink: 'https://nta.ac.in',
    isNew: true,
    jobType: 'Central'
  },
  {
    id: 'rrb-alp-2025-results',
    category: 'Results',
    title: 'RRB Assistant Loco Pilot (ALP) CEN 01/2024: List of Candidates Shortlisted for Aptitude Test (CBT-3)',
    organization: 'Railway Recruitment Boards (RRB)',
    releaseDate: '2026-01-12',
    description: 'Results for RRB ALP CBT-2 have been declared across all regional RRB websites.',
    applyLink: 'https://www.indianrailways.gov.in',
    pdfLink: 'https://www.indianrailways.gov.in',
    isNew: true,
    jobType: 'Central'
  },
  {
    id: 'uppsc-ro-aro-2026',
    category: 'Jobs',
    title: 'UPPSC Review Officer (RO) / Assistant Review Officer (ARO) Exam 2026: Apply Online for 411 Posts',
    organization: 'Uttar Pradesh Public Service Commission (UPPSC)',
    releaseDate: '2026-01-10',
    description: 'Online applications are invited for RO/ARO positions in UP Secretariat and other departments.',
    applyLink: 'https://uppsc.up.nic.in',
    pdfLink: 'https://uppsc.up.nic.in',
    isNew: true,
    jobType: 'State'
  }
];

export const CATEGORIES = ['All', 'Jobs', 'AdmitCards', 'Results', 'AnswerKeys', 'Syllabus'];
export const QUALIFICATIONS = ['All', '10th Pass', '12th Pass', 'Graduate', 'Post Graduate', 'ITI/Diploma'];
