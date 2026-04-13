// 'use client';
// import { ArrowLeft, ChevronRight, Loader2, Shield } from 'lucide-react';
// import Link from 'next/link';
// import { useStaffApplicationContext } from '../hooks';

// const POSITIONS = [
//   'Head Coach',
//   'Assistant Coach',
//   'Analyst',
//   'Team Manager',
//   'Content Creator',
//   'Social Media Manager',
//   'Event Organizer',
//   'Graphic Designer',
//   'Videographer / Editor',
//   'Volunteer',
//   'Other',
// ];

// export default function StaffForm() {
//   const { form, isSubmitting, onSubmit } = useStaffApplicationContext();
//   const {
//     register,
//     formState: { errors },
//   } = form;

//   return (
//     <div className="relative min-h-screen bg-[#0A0A0A]">
//       <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

//       <div className="relative z-10 py-24">
//         {/* Back */}
//         <Link
//           href="/career"
//           className="inline-flex items-center text-[#888] hover:text-white text-sm transition-colors mb-10"
//         >
//           <ArrowLeft size={14} className="mr-2" />
//           Back to Career
//         </Link>

//         <div className="max-w-2xl">
//           {/* Header */}
//           <div className="mb-10">
//             <div className="w-14 h-14 bg-gradient-to-br from-[#FF9900]/20 to-[#FF6B00]/10 clip-corner flex items-center justify-center text-[#FF9900] mb-6">
//               <Shield size={28} />
//             </div>
//             <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
//               Staff
//               <br />
//               <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF9900] to-[#F5E600]">
//                 Application
//               </span>
//             </h1>
//             <p className="text-[#888] text-sm">
//               Join our team behind the scenes. Fill in your details and we will reach out within
//               3–5 business days.
//             </p>
//           </div>

//           {/* Form */}
//           <form onSubmit={onSubmit} noValidate className="space-y-5">
//             {/* Full Name */}
//             <div>
//               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//                 Full Name <span className="text-[#FF9900]">*</span>
//               </label>
//               <input
//                 {...register('full_name')}
//                 placeholder="Enter your full name"
//                 className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF9900]/60 transition-colors placeholder:text-[#444]"
//               />
//               {errors.full_name && (
//                 <p className="text-[#FF9900] text-xs mt-1">{errors.full_name.message}</p>
//               )}
//             </div>

//             {/* Email + Phone */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//               <div>
//                 <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//                   Email <span className="text-[#FF9900]">*</span>
//                 </label>
//                 <input
//                   {...register('email')}
//                   type="email"
//                   placeholder="your@email.com"
//                   className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF9900]/60 transition-colors placeholder:text-[#444]"
//                 />
//                 {errors.email && (
//                   <p className="text-[#FF9900] text-xs mt-1">{errors.email.message}</p>
//                 )}
//               </div>
//               <div>
//                 <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//                   Phone <span className="text-[#FF9900]">*</span>
//                 </label>
//                 <input
//                   {...register('phone')}
//                   type="tel"
//                   placeholder="+62 8xx xxxx xxxx"
//                   className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF9900]/60 transition-colors placeholder:text-[#444]"
//                 />
//                 {errors.phone && (
//                   <p className="text-[#FF9900] text-xs mt-1">{errors.phone.message}</p>
//                 )}
//               </div>
//             </div>

//             {/* Position */}
//             <div>
//               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//                 Applied Position <span className="text-[#FF9900]">*</span>
//               </label>
//               <select
//                 {...register('position')}
//                 className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF9900]/60 transition-colors appearance-none"
//               >
//                 <option value="">Select a position</option>
//                 {POSITIONS.map((pos) => (
//                   <option key={pos} value={pos}>
//                     {pos}
//                   </option>
//                 ))}
//               </select>
//               {errors.position && (
//                 <p className="text-[#FF9900] text-xs mt-1">{errors.position.message}</p>
//               )}
//             </div>

//             {/* Resume URL */}
//             <div>
//               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//                 CV / Portfolio Link
//               </label>
//               <input
//                 {...register('resume_url')}
//                 type="url"
//                 placeholder="https://drive.google.com/... or LinkedIn URL"
//                 className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF9900]/60 transition-colors placeholder:text-[#444]"
//               />
//               {errors.resume_url && (
//                 <p className="text-[#FF9900] text-xs mt-1">{errors.resume_url.message}</p>
//               )}
//             </div>

//             {/* Message */}
//             <div>
//               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//                 Why do you want to join TalentCore?
//               </label>
//               <textarea
//                 {...register('message')}
//                 rows={4}
//                 placeholder="Tell us about your background, skills, and what drives your passion for esports..."
//                 className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF9900]/60 transition-colors placeholder:text-[#444] resize-none"
//               />
//               {errors.message && (
//                 <p className="text-[#FF9900] text-xs mt-1">{errors.message.message}</p>
//               )}
//             </div>

//             {/* Submit */}
//             <div className="pt-2">
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-[#FF9900] to-[#F5E600] text-black font-black uppercase tracking-widest text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 {isSubmitting ? (
//                   <>
//                     <Loader2 size={16} className="animate-spin" />
//                     <span>Submitting...</span>
//                   </>
//                 ) : (
//                   <>
//                     <span>Submit Application</span>
//                     <ChevronRight size={16} />
//                   </>
//                 )}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }
