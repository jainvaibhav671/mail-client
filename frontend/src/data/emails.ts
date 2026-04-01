import type { Email } from "@/types/account";

export const gmailEmails: Email[] = [
  {
    id: 1,
    sender: "John Doe",
    email: "john.doe@example.com",
    subject: "Project Update",
    preview: "Hey, just wanted to give you an update on the project...",
    date: "10:30 AM",
    unread: true,
    body: `Hey,

Just wanted to give you an update on the project. We've made significant progress on the frontend implementation and are on track to meet the deadline.

Key highlights:
- Completed user authentication flow
- Implemented the dashboard layout
- Started working on the email compose feature

Let me know if you have any questions or need more details.

Best regards,
John`,
  },
  {
    id: 2,
    sender: "Sarah Smith",
    email: "sarah.smith@company.com",
    subject: "Meeting Tomorrow",
    preview: "Don't forget we have a meeting scheduled for tomorrow...",
    date: "Yesterday",
    unread: true,
    body: `Hi,

Don't forget we have a meeting scheduled for tomorrow at 2 PM to discuss the Q1 roadmap.

Please come prepared with your updates and any blockers you might be facing.

See you there!

Sarah`,
  },
  {
    id: 3,
    sender: "Newsletter",
    email: "newsletter@techweekly.com",
    subject: "This Week in Tech",
    preview: "Here are the top stories from this week in technology...",
    date: "Mar 12",
    unread: false,
    body: `Welcome to your weekly tech roundup!

Top Stories:
1. AI continues to reshape industries
2. New browser engine promises better performance
3. Security vulnerabilities discovered in popular framework

Read more on our website.

Unsubscribe | Manage preferences`,
  },
  {
    id: 4,
    sender: "Mike Johnson",
    email: "mike.j@startup.io",
    subject: "Collaboration Opportunity",
    preview: "I came across your work and I'd love to discuss a potential...",
    date: "Mar 11",
    unread: false,
    body: `Hi there,

I came across your work and I'd love to discuss a potential collaboration opportunity.

We are building a productivity tool for remote teams and think your expertise could be valuable.

Are you available for a quick call this week?

Cheers,
Mike`,
  },
  {
    id: 5,
    sender: "HR Department",
    email: "hr@company.com",
    subject: "Benefits Enrollment Reminder",
    preview: "This is a reminder that the open enrollment period ends...",
    date: "Mar 10",
    unread: false,
    body: `Dear Employee,

This is a reminder that the open enrollment period ends on March 31st.

Please review your benefits options and make any necessary changes through the employee portal.

If you have questions, please contact HR.

Best,
HR Department`,
  },
  {
    id: 6,
    sender: "Emily Chen",
    email: "emily.chen@design.co",
    subject: "New Design Assets",
    preview: "I've uploaded the new design assets to the shared folder...",
    date: "Mar 9",
    unread: false,
    body: `Hi team,

I've uploaded the new design assets to the shared folder. Here's what's included:

- New icon set (SVG)
- Updated color palette
- Component library documentation

Please review and let me know if you need any modifications.

Thanks,
Emily`,
  },
];

export const outlookEmails: Email[] = [
  {
    id: 101,
    sender: "David Wilson",
    email: "d.wilson@enterprise.com",
    subject: "Q1 Budget Review",
    preview: "Please review the attached Q1 budget breakdown before our...",
    date: "11:15 AM",
    unread: true,
    body: `Hi team,

Please review the attached Q1 budget breakdown before our meeting on Friday.

Key points to note:
- Marketing spend is 12% over target
- Engineering headcount is on track
- Infrastructure costs reduced by 8%

Let me know if you have questions.

David`,
  },
  {
    id: 102,
    sender: "Lisa Park",
    email: "lisa.park@enterprise.com",
    subject: "Client Presentation Draft",
    preview: "Here's the first draft of the client presentation for...",
    date: "Yesterday",
    unread: true,
    body: `Hi,

Here's the first draft of the client presentation for the Henderson account. I've included the competitive analysis and our proposed timeline.

Please review slides 5-12 carefully as those cover the technical specifications.

Thanks,
Lisa`,
  },
  {
    id: 103,
    sender: "IT Support",
    email: "it-support@enterprise.com",
    subject: "Scheduled Maintenance Notice",
    preview: "Our servers will undergo scheduled maintenance this weekend...",
    date: "Mar 12",
    unread: false,
    body: `Dear all,

Our servers will undergo scheduled maintenance this weekend (March 15-16).

Expected downtime: Saturday 10 PM - Sunday 6 AM EST

Services affected:
- Email (limited access via mobile)
- VPN
- Internal file shares

Please plan accordingly.

IT Support Team`,
  },
  {
    id: 104,
    sender: "Rachel Green",
    email: "r.green@partner.org",
    subject: "Partnership Agreement",
    preview: "Attached is the revised partnership agreement with the...",
    date: "Mar 11",
    unread: false,
    body: `Hi,

Attached is the revised partnership agreement with the changes we discussed. The key updates are in sections 3.2 and 5.1.

Please review and let me know if legal has any additional feedback.

Best,
Rachel`,
  },
];
