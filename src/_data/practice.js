const {all} = require('./videoLibrary');
const examples = require('./coldCallPracticeDemos.json');
const site = require('./site.json');
const hotel = all.find(x=>x.slug==='hotel-corporate-travel-cold-call');
const replies = [
 ['We already have a hotel.', 'When your usual hotel is full, can you book another property nearby?', 'If they can, ask about the next stay. If the hotel covers every visit, thank them and finish the call.'],
 ['We have an exclusive contract.', 'When does your travel team next review the hotel list?', 'Ask how to apply only if the review is open. Respect the current agreement.'],
 ['Head office approves travel.', 'Who reviews properties near this site for your travel programme?', 'Ask for the supplier process and a contact. A referral alone is not a meeting.'],
 ['Just send me a rate.', 'Which dates and how many rooms should I check for you?', 'Confirm the travel allowance, taxes and parking before quoting. Email the requested details.']
];
const stays = [
 ['Construction crews','How many rooms do you need on each shift, and what size vehicles will be on site?',5,3],
 ['Visiting engineers','Which nights do the engineers stay, and how early do they need to leave for the site?',3,2],
 ['Training groups','Which arrivals are confirmed, and does the company pay for all the rooms together?',8,2]
];
const notes = [
 ['opener','cold-call-opener-example','Open a call','The first question','When there is a company you would like to win, who makes the first call?','The answer tells you who handles outreach. Pause long enough to hear a name or a role.','Who usually contacts new accounts on your team?','Explaining your service before the buyer answers.'],
 ['send-me-information','send-me-information','Objections','Send me information','Sure. What would be most useful: how the approval process works, or an example from a similar company?','Giving the buyer two options makes it easier to choose something useful.','What would you like me to include in the email?','Counting an email request as a booked meeting.'],
 ['callback','call-me-next-week','Follow-up','Call me next week','You asked me to call back about invoice approvals. Is now still a good time?','A quick reminder lets the buyer pick up where the last call ended. Confirm a day and time zone before hanging up.','Would Tuesday at ten Eastern work to review the approval steps?','Logging a vague reminder without a topic or time.'],
 ['fleet-repair','fleet-repair-cold-call','Industry calls','Fleet repair','When they’re booked up, can you use a second shop?','A question about overflow reveals whether the depot can approve a backup shop.','Which repairs can your local team authorise?','Asking for a meeting before checking who chooses the shop.'],
 ['cybersecurity','cybersecurity-cold-call','Industry calls','Cybersecurity','What did their last review cover?','The buyer can describe an actual gap without having to defend the current provider.','Who would lead the next incident response exercise?','Assuming every IT review includes a response drill.'],
 ['it-staffing','it-staffing-cold-call','Industry calls','IT staffing','I saw your contract network administrator opening. Are you still hiring for it?','An active role gives the hiring manager a specific reason to talk.','Are you accepting agency submissions for that opening?','Sending candidates before confirming the submission process.'],
 ['appointment-setting','b2b-appointment-setting-call','Book a meeting','Appointment setting','When a customer needs a part you don’t have, how do you find it today?','Understanding the purchasing process gives both people a reason to meet.','Would it help to check those two part numbers together on Thursday?','Offering a calendar slot without saying what you will resolve.'],
 ['voicemail','b2b-voicemail-example','Follow-up','A short voicemail','Hi, Alex with CallTeam. I’m calling for a Calgary body shop that repairs service vans.','A local example helps the listener decide whether to call back. Say your number slowly.','If you need a backup shop for your vans, call me at [number].','Rushing through your number or listing every service.'],
 ['how-did-you-get-my-number','how-did-you-get-my-number','Objections','How did you get my number?','I found it in your company’s public staff directory.','A specific, truthful answer addresses the concern. Use the actual source. If asked to stop, end the call and record the request.','I got this number from [verified source]. Would you like me to remove it?','Guessing the source or continuing the pitch after a stop request.']
];
const clips=notes.map(([id,slug,group,title,line,why,alt,mistake],i)=>{
  const v=all.find(v=>v.slug===slug);
  const d=examples.find(x=>x.id===id);
  const script=d?.sourceUrl || [v.related+'#copy-opener',v.related,'#cae-callback-transcript',v.related][i];
  const headingId=['cae-opener-title','cae-information-title','cae-callback-title','cae-fleet-title'][i] || id+'-title';
  return {id,group,title,line,why,alt,mistake,v,d,script,headingId,number:String(i+1).padStart(2,'0'),words:i<3?'cae-'+['opener','information','callback'][i]+'-words':id+'-words',
    transcript:i<4?['cae-opener-transcript','cae-information-transcript','cae-callback-transcript','cae-fleet-words'][i]:id+'-transcript'};
});
const groups=[...new Set(clips.map(x=>x.group))];
const checks=['Identified the caller and gave a specific reason for calling','Asked one relevant question and paused','Used the answer in the next question','Checked who can make the decision','Agreed on a next step or respected a clear no'];
const faq=[
 ['Are these real customer calls?', 'All nine recordings are scripted practice demonstrations with AI narration. The examples draw on CallTeam scripts and campaign work. Client results appear separately.'],
 ['How do I practise a cold call with a colleague?', 'Listen once, then have your partner read the buyer lines. Try the reply without looking. Switch roles and repeat the question that felt least natural.'],
 ['What should I say if a prospect asks for information?', 'Ask what would help them decide. Offer a relevant example or a short explanation of the process. Send the item they choose and ask permission before following up.'],
 ['How can I tell whether a callback is a meeting?', 'A callback gives you permission to resume a conversation. Count a booked meeting when both people agree to a specific time and a purpose that meets your qualification criteria.'],
 ['Can my sales team use the transcripts?', 'Yes. Copy a line or share a practice script with your team. Replace example names, claims and account details with facts you can verify.']
];
const url=site.url+'/resources/cold-call-audio-examples/';
const schema={'@context':'https://schema.org','@graph':[
 {'@type':'CollectionPage','@id':url+'#webpage',url,name:'9 B2B Cold Call Examples With Audio and Transcripts',datePublished:'2026-11-25',dateModified:'2026-12-16',isPartOf:{'@id':site.websiteId},publisher:{'@id':site.organizationId},inLanguage:'en-CA',isAccessibleForFree:true,mainEntity:{'@id':url+'#calling-examples'}},
 {'@type':'ItemList','@id':url+'#calling-examples',name:'B2B cold call practice examples',numberOfItems:clips.length,itemListElement:clips.map(({v,title,id},i)=>({'@type':'ListItem',position:i+1,name:title,url:url+'#'+id,item:v.video}))},
 {'@type':'FAQPage','@id':url+'#faq',mainEntity:faq.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
 {'@type':'BreadcrumbList',itemListElement:[['Home','/'],['Cold call scripts','/resources/cold-call-scripts/'],['Audio examples','/resources/cold-call-audio-examples/']].map(([name,p],i)=>({'@type':'ListItem',position:i+1,name,item:site.url+p}))}
]};
module.exports={hotel,replies,stays,clips,groups,checks,faq,schema};
