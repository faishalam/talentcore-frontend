// 'use client';
// import useTalentApplicationContext from '../../hooks';

// export default function TalentForm() {
//   useTalentApplicationContext();
//   // return (
//   //   <div className="relative min-h-screen bg-[#0A0A0A]">
//   //     <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>

//   //     <div className="relative z-10 py-24">
//   //       {/* Back */}
//   //       <Link
//   //         href="/career"
//   //         className="inline-flex items-center text-[#888] hover:text-white text-sm transition-colors mb-10"
//   //       >
//   //         <ArrowLeft size={14} className="mr-2" />
//   //         Back to Career
//   //       </Link>

//   //       <div className="max-w-2xl">
//   //         {/* Header */}
//   //         <div className="mb-10">
//   //           <div className="w-14 h-14 bg-gradient-to-br from-[#FF6B00]/20 to-[#F5E600]/10 clip-corner flex items-center justify-center text-[#F5E600] mb-6">
//   //             <Crosshair size={28} />
//   //           </div>
//   //           <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter mb-3">
//   //             Talent
//   //             <br />
//   //             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] to-[#F5E600]">
//   //               Registration
//   //             </span>
//   //           </h1>
//   //           <p className="text-[#888] text-sm">
//   //             Fill in your details below. Our recruitment team will review and contact you within
//   //             3–5 business days.
//   //           </p>
//   //         </div>

//   //         {/* Form */}
//   //         <form onSubmit={handleSubmit(onSubmit, onInvalid)} noValidate className="space-y-5">
//   //           {/* Full Name */}
//   //           <Controller
//   //             name="fullname"
//   //             control={control}
//   //             render={({ field }) => (
//   //               <CInput
//   //                 {...field}
//   //                 label="Fullname*"
//   //                 className="w-full"
//   //                 type="text"
//   //                 placeholder="Masukkan nama lengkap"
//   //                 error={!!errors.fullname}
//   //               />
//   //             )}
//   //           />

//   //           {/* Email + Phone */}
//   //           <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//   //             <div>
//   //               <Controller
//   //                 name="email"
//   //                 control={control}
//   //                 render={({ field }) => (
//   //                   <CInput
//   //                     {...field}
//   //                     label="Email*"
//   //                     className="w-full"
//   //                     type="email"
//   //                     placeholder="your@email.com"
//   //                     error={!!errors.email}
//   //                   />
//   //                 )}
//   //               />
//   //             </div>
//   //             <div>
//   //               <Controller
//   //                 name="phone"
//   //                 control={control}
//   //                 render={({ field }) => (
//   //                   <CInput
//   //                     {...field}
//   //                     label="Phone*"
//   //                     className="w-full"
//   //                     type="tel"
//   //                     placeholder="+62 8xx xxxx xxxx"
//   //                     error={!!errors.phone}
//   //                   />
//   //                 )}
//   //               />
//   //             </div>
//   //           </div>

//   //           {/* Main Game */}
//   //           <div>
//   //             <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//   //               Main Game <span className="text-[#FF6B00]">*</span>
//   //             </label>
//   //             <Controller
//   //               name="game_id"
//   //               control={control}
//   //               render={({ field }) => (
//   //                 <select
//   //                   {...field}
//   //                   onChange={(e) => field.onChange(Number(e.target.value))}
//   //                   disabled={isLoadingGames}
//   //                   className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors appearance-none disabled:opacity-50"
//   //                 >
//   //                   <option value={0} disabled>
//   //                     {isLoadingGames ? 'Loading games...' : 'Select your main game'}
//   //                   </option>
//   //                   {gameList?.map((game) => (
//   //                     <option key={game.id} value={Number(game.id)}>
//   //                       {game.name}
//   //                     </option>
//   //                   ))}
//   //                 </select>
//   //               )}
//   //             />
//   //             {errors.game_id && (
//   //               <p className="text-[#FF6B00] text-xs mt-1">{errors.game_id.message}</p>
//   //             )}
//   //           </div>

//   //           {/* IGN + Rank */}
//   //           <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
//   //             <div>
//   //               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//   //                 In-Game Name (IGN) <span className="text-[#FF6B00]">*</span>
//   //               </label>
//   //               <input
//   //                 {...register('ign')}
//   //                 placeholder="Your IGN"
//   //                 className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#444]"
//   //               />
//   //               {errors.ign && <p className="text-[#FF6B00] text-xs mt-1">{errors.ign.message}</p>}
//   //             </div>
//   //             <div>
//   //               <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//   //                 Current Rank
//   //               </label>
//   //               <input
//   //                 {...register('rank')}
//   //                 placeholder="e.g. Radiant, Mythic Glory"
//   //                 className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#444]"
//   //               />
//   //             </div>
//   //           </div>

//   //           {/* Message */}
//   //           <div>
//   //             <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-[#888] mb-2">
//   //               Experience / Achievements
//   //             </label>
//   //             <textarea
//   //               {...register('message')}
//   //               rows={4}
//   //               placeholder="Tell us about your tournament history, achievements, or anything that makes you stand out..."
//   //               className="w-full bg-[#1C1C1C] border border-[#2A2A2A] text-white text-sm px-4 py-3 focus:outline-none focus:border-[#FF6B00]/60 transition-colors placeholder:text-[#444] resize-none"
//   //             />
//   //             {errors.message && (
//   //               <p className="text-[#FF6B00] text-xs mt-1">{errors.message.message}</p>
//   //             )}
//   //           </div>

//   //           {/* Submit */}
//   //           <div className="pt-2">
//   //             <button
//   //               type="submit"
//   //               disabled={isSubmitting}
//   //               className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-[#FF6B00] to-[#FF9900] text-black font-black uppercase tracking-widest text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed glow-pulse"
//   //             >
//   //               {isSubmitting ? (
//   //                 <>
//   //                   <Loader2 size={16} className="animate-spin" />
//   //                   <span>Submitting...</span>
//   //                 </>
//   //               ) : (
//   //                 <>
//   //                   <span>Submit Application</span>
//   //                   <ChevronRight size={16} />
//   //                 </>
//   //               )}
//   //             </button>
//   //           </div>
//   //         </form>
//   //       </div>
//   //     </div>
//   //   </div>
//   // );
// }
