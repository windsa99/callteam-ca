const callboxPrice = require('./callboxRate').label;
module.exports = {
  originalCheck: '2026-11-30',
  breadcrumb: 'Staffing agency lead generation companies',
  intro: 'Compare seven companies that help staffing and recruiting firms win employer accounts. See who makes the calls, what you pay and what your recruiter gets.',
  quickHeading: 'Which provider should you shortlist?',
  tableButton: 'Compare the seven companies',
  quickChoices: [
    { label: 'Our pick for employer outreach by phone', name: 'CallTeam', anchor: 'callteam', reason: 'calls hiring managers, handles follow-up and books qualified meetings.' },
    { label: 'Pay per attended meeting', name: 'Vivin Sales', anchor: 'vivin', reason: 'bills for meetings that take place and meet your written criteria.' },
    { label: 'Multiple IT staffing markets', name: 'Callbox', anchor: 'callbox', reason: 'can assign separate teams by market.' }
  ],
  buyerSection: ['staffing-costs', 'Costs per meeting'],
  tableHeading: 'Compare staffing agency lead generation companies',
  tableCaption: 'Staffing services, prices and terms for seven providers.',
  method: 'We checked each provider’s staffing offer, pricing and published terms.',
  priceSources: true,
  columns: ['Best fit', 'What you get', 'Published price', 'Check first'],
  priceNote: 'Confirm the currency when a provider lists a price with just a dollar sign.',
  verdictHeading: 'Staffing lead generation company verdicts',
  providers: [
    {
      id: 'callteam',
      name: 'CallTeam',
      headline: 'Best for reaching hiring managers by phone',
      cells: [
        'Contract, temp or permanent staffing in a defined market',
        'North America–based human callers, qualified employer meetings and CRM notes',
        'From US$4,000/month when your campaign is ready to start',
        'We price new list research, data and extra coverage in your quote'
      ],
      verdict: 'Hire CallTeam to work your employer list or build one for you. Our North America–based human callers reach hiring managers, leave live voicemails, use approved prerecorded voicemail drops and make scheduled callbacks.',
      checkTitle: 'What your recruiter gets',
      check: 'We check the hiring need and whether your agency can submit candidates. Your CRM notes include who approves suppliers and what the buyer agreed to do next.',
      sources: [
        ['Managed calling pricing', '/pricing/'],
        ['CallTeam staffing agency lead generation', '/services/staffing-agency-lead-generation/'],
        ['Hear the staffing call demo', '#staffing-call-demo'],
        ['See the sample CRM notes', '#staffing-handoff']
      ]
    },
    {
      id: 'vivin',
      name: 'Vivin Sales',
      headline: 'Best fit for paying per attended employer meeting',
      cells: [
        'Staffing firms that want to cap spending on attended appointments',
        'Meetings screened for role, location and timing',
        'US$100–$500 per attended staffing appointment. No setup fee.',
        'Set your monthly cap, staffing approval criteria and replacement terms'
      ],
      verdict: 'Choose Vivin if your recruiters can take meetings as they come in. If they handle booking too, Vivin sells accepted employer leads for US$15–$500 each.',
      checkTitle: 'Define who qualifies',
      check: 'Put approved roles, worksites and the buyer’s authority in writing. Confirm the monthly cap, term and how to dispute a charge.',
      sources: [
        ['Staffing appointment prices and terms', 'https://vivinsales.ca/pay-per-appointment/staffing-agencies/'],
        ['Staffing pay-per-lead prices and terms', 'https://vivinsales.ca/pay-per-lead/staffing-agencies/']
      ]
    },
    {
      id: 'saleshive',
      name: 'SalesHive',
      headline: 'Best fit for managed calling with optional email',
      cells: [
        'Staffing teams selling to HR, talent acquisition and procurement',
        'SDR team, researched lists, calls and booked meetings',
        'Custom monthly quote for managed outbound',
        'Price US-based coverage and check the billing end date after notice'
      ],
      verdict: 'SalesHive fits agencies that want a dedicated strategist to run outreach. Its staffing service covers contract hiring and preferred supplier lists.',
      checkTitle: 'Get the caller location in writing',
      check: 'SalesHive offers US-based and offshore reps. Get the caller location and call volume in writing. Monthly plans bill through the next billing month after notice. Annual plans commit you to 12 months.',
      sources: [
        ['Managed SDR pricing and cancellation', 'https://saleshive.com/pricing'],
        ['SalesHive staffing and recruiting service', 'https://saleshive.com/industries/staffing-recruiting']
      ]
    },
    {
      id: 'callbox',
      name: 'Callbox',
      headline: 'Best fit for IT staffing across several buyer groups',
      cells: [
        'IT staffing firms with enough accounts for a full campaign team',
        'Outreach across several channels and meetings with IT hiring teams',
        callboxPrice + '/month calculator estimate for one pod. Exact quote required.',
        'Confirm the territory, channels and coverage per team'
      ],
      verdict: 'Use Callbox when you need separate teams for different IT staffing markets or buyer groups.',
      checkTitle: 'Start with a territory your desk can fill',
      check: 'A full team may be too much for one small market. Ask how many accounts fit your first market and what it costs to add another.',
      sources: [
        ['Callbox pod pricing estimate', 'https://www.callboxinc.com/lead-generation-pricing/'],
        ['Callbox IT staffing program', 'https://www.callboxinc.com/industries-we-serve/it-staffing-lead-generation/']
      ]
    },
    {
      id: 'belkins',
      name: 'Belkins',
      headline: 'Best fit for email, LinkedIn and a quoted calling program',
      cells: [
        'Recruiting firms that can use several outreach channels',
        'Account research and meetings under your agreed plan',
        'Cold calling page advertises a starter price from $5,000. Request a staffing quote.',
        'Confirm call coverage, caller location, minimum term and meeting rules'
      ],
      verdict: 'Buy Belkins if your market needs several channels and your quote covers the phone work. Its recruitment page shows an IT staffing campaign.',
      checkTitle: 'Price the phone work',
      check: 'Belkins offers standalone calling and combined campaigns. Get the staffing quote before you budget. Ask where the callers are based, how many accounts they cover and who handles callbacks.',
      sources: [
        ['Belkins cold calling starter and scope', 'https://belkins.io/cold-calling-services'],
        ['Belkins recruitment and staffing service', 'https://belkins.io/industries/recruitment-staffing']
      ]
    },
    {
      id: 'levelup-leads',
      name: 'LevelUp Leads',
      headline: 'Best fit for a staffed calling or multichannel campaign',
      cells: [
        'Staffing firms with a defined niche and a steady list of employers',
        'Outbound SDR support with calling-only or multichannel packages',
        'Lead generation packages start at $5,000. Exact staffing scope quoted.',
        'Three-month initial term with monthly payments upfront, per the FAQ'
      ],
      verdict: 'Hire LevelUp Leads once you have enough employer accounts to keep an SDR busy for three months.',
      checkTitle: 'Ask what three months buys',
      check: 'Compare the calling-only and multichannel quotes. Reject a volume target that leaves out the job titles or meeting criteria.',
      sources: [
        ['LevelUp Leads packages', 'https://levelupleads.io/packages/'],
        ['LevelUp Leads payment and contract FAQ', 'https://levelupleads.io/faq/'],
        ['LevelUp Leads HR and staffing service', 'https://levelupleads.io/industries-served/hr-staffing/']
      ]
    },
    {
      id: 'sales-co',
      name: 'Sales.co',
      headline: 'Best fit for email outreach tied to hiring signals',
      cells: [
        'Recruiting teams that can qualify interested replies',
        'Research and email outreach, with calling available as an add-on',
        '$4,500 upfront for a 90-day email pilot ($1,500/month equivalent). $2,500 month to month.',
        'Budget $2,000/month extra for calls'
      ],
      verdict: 'Use Sales.co to email employers showing signs they’re hiring. Your recruiters will need time to qualify replies.',
      checkTitle: 'Confirm the phone add-on',
      check: 'Sales.co starts with email and offers calls once the email pitch proves itself. Ask what results qualify and who handles callbacks.',
      sources: [
        ['Sales.co pilot, monthly plan and extras', 'https://sales.co/pricing'],
        ['Sales.co staffing offer and channel prices', 'https://sales.co/industries/recruiting-staffing']
      ]
    }
  ],
  quoteHeading: 'Five questions to ask before you hire a staffing lead generation company',
  quoteIntro: 'Give each provider the same roles, territory and account criteria.',
  quoteQuestions: [
    'Who makes the calls, where are they based and who handles callbacks?',
    'How do you verify the role, worksite, start date and whether we can submit candidates?',
    'Do you charge for leads, bookings, attended meetings or monthly coverage?',
    'What will we pay for the first term, including setup, data, calls and required extras?',
    'Show us a sample CRM handoff. How do you record missed meetings, closed supplier lists and filled jobs?'
  ],
  related: ['Read the staffing and recruiting outbound playbook', '/articles/staffing-recruiting-outbound-sales-playbook/'],
  faqHeading: 'Staffing agency lead generation FAQs',
  faqs: [
    { question: 'What is lead generation for staffing agencies?', answer: 'It means finding employers who need temporary staff, contractors or permanent hires. A lead generation company can reach the hiring manager and check whether your firm can help.' },
    { question: 'Which staffing lead generation company should I hire?', answer: 'CallTeam is our pick when you want experienced callers to handle employer outreach. Your recruiters can spend their time on live hiring needs and supplier reviews with an agreed next step.' },
    { question: 'How much does staffing agency lead generation cost?', answer: 'CallTeam starts at US$4,000 a month for a campaign ready to start. Vivin charges US$100 to US$500 per attended staffing appointment. Include setup and data fees from your quote when you compare.' },
    { question: 'What makes a staffing sales appointment qualified?', answer: 'The opening or supplier review fits your desk. The buyer can help approve a supplier and agrees to a specific next step.' },
    { question: 'Does a staffing sales meeting count as a job order?', answer: 'You get a job order when the employer asks you to fill a role. Track job orders and meetings separately.' },
    { question: 'What should a provider do if the approved supplier list is closed?', answer: 'Log who manages the list and any review date the buyer gives you. Ask when they want a callback.' },
    { question: 'Can CallTeam build an employer list and follow up inside our CRM?', answer: 'Yes. We can research new accounts or work your list. We log buyer notes and agreed follow-ups in your CRM workflow.' }
  ],
  ctaHeading: 'Talk through one staffing campaign',
  ctaCopy: 'Bring one role you fill and one market you serve. We’ll show who we’d call and what your recruiter would get after that conversation.',
  service: ['See CallTeam’s staffing lead generation service', '/services/staffing-agency-lead-generation/']
};
