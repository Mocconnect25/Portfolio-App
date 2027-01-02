import { COMPANY, SUPPORT } from './company';
import { LIMITS } from './features';

const { appName: APP, email: EMAIL } = COMPANY;

// Help & Support: questions grouped by topic. Each answer is a list of paragraphs.
// The app links to the answers that have an id (/support/help#waiting-for-message): keep those ids.
export const HELP_TOPICS = [
  {
    title: 'Messages that do not open',
    questions: [
      {
        id: 'waiting-for-message',
        q: 'It says "Waiting for this message". What should I do?',
        a: [
          'Every message is locked with a key that only the phones in the chat have. This note means the message reached your phone, but the key to open it did not. It usually happens after someone reinstalled the app or changed phones, or when a phone was offline.',
          `In a one-to-one chat, first check that you are online. ${APP} then asks the sender's phone to lock the message again for you. Ask the sender to open ${APP} with an internet connection. The message then opens by itself.`,
          'In a group, open the group while you are online, so that your phone can collect the group key.',
          `Update ${APP} on both phones from the Play Store. If the message still does not open, ask the sender to send it again. We cannot open it for you, because we do not have the key.`,
        ],
      },
      {
        id: 'message-cannot-be-opened',
        q: 'I am no longer in a group, and a message in it cannot be opened. Why?',
        a: [
          'Someone added you to the group and sent a message, but you were removed or left before your phone received the group key. Only members can get that key. When the last member leaves a group, the group, its messages and its keys are also deleted from our servers.',
          'That message cannot be recovered on your phone. Ask the person who sent it to send it to you again in a one-to-one chat, or to add you to a group again and send it there.',
          'The chat stays on your phone, but you cannot send messages in it because you are no longer a member. If you still see a message box there, or the group looks like a one-to-one chat, update the app from the Play Store. To remove the chat, press and hold it in the chat list and choose delete.',
        ],
      },
    ],
  },
  {
    title: 'Signing in',
    questions: [
      {
        q: 'How do I sign in?',
        a: [
          'Enter your 10-digit Indian mobile number. We send a 6-digit code by SMS. Enter the code and you are in. There is no password.',
        ],
      },
      {
        q: 'I did not receive the code.',
        a: [
          'Check that the number is correct and that your phone has signal, then wait a minute and ask for a new code. Codes are valid for 10 minutes.',
          'To protect your number, you can ask for one code a minute and up to five codes an hour. If you have reached the limit, try again later.',
        ],
      },
      {
        q: 'It says there were too many incorrect attempts.',
        a: ['After five wrong entries the code is cancelled. Ask for a new code and enter it carefully.'],
      },
      {
        q: 'Can I use my account on two phones?',
        a: [
          'No. Your account is signed in on one phone at a time. Signing in on a new phone signs you out of the old one.',
        ],
      },
    ],
  },
  {
    title: 'For shop owners',
    questions: [
      {
        q: 'How do I share my price list with customers?',
        a: [
          'Subscribe to Premium, create a list, add your items with quantity and price, then choose customers from your contacts. You can also skip that step and share the list later.',
          'You can also show or print the list\'s QR code, or send its link in any app. Customers without the app are taken to the Play Store to install it.',
        ],
      },
      {
        q: 'Can I add my items from Excel?',
        a: [
          'Yes. When you create a Premium list, choose an Excel (.xlsx) or CSV file. The screen shows the column names your file needs. Only the item name is required, and you can check everything before you save the list.',
        ],
      },
      {
        q: 'How do I pack an order and tell the customer what to pay?',
        a: [
          'Open the order in the chat and tap "Open order to pack". Tick each item as you pack it and leave unavailable items unticked.',
          'Tap "Send to customer". The customer receives a PDF slip with the packed items, the items that were not available, and the updated amount to pay.',
        ],
      },
      {
        q: 'How do I add a picture to my price list?',
        a: ['Tap the picture box next to the list name while creating a Premium list. To change it later, open the list and tap its picture at the top.'],
      },
      {
        q: 'How do orders reach me?',
        a: ['An order arrives in your chat with that customer, as a list of the items and quantities they chose.'],
      },
      {
        q: 'What happens if my Premium payment fails?',
        a: [
          'Premium is paused until a payment succeeds. Your account, chats and lists are kept, but your priced lists are locked: they appear greyed out and cannot be opened by you or your customers. They open again as soon as Premium is active. See the Refund & Cancellation Policy.',
        ],
      },
      {
        q: 'Does the app take a share of my sales?',
        a: [`No. Customers pay you directly. ${APP} does not collect payment for orders.`],
      },
    ],
  },
  {
    title: 'For customers',
    questions: [
      {
        q: 'How do I get a shop\'s price list?',
        a: [
          'The shop can share it with you directly, and it then appears in your chat with the shop. You can also tap the link the shop sent you, or open the menu (⋮) on the chats screen, choose "Scan list QR" and scan the shop\'s code.',
        ],
      },
      {
        q: 'How do I order from a shop?',
        a: [
          'Open the list the shop shared with you, choose the items and quantities you want, and send the order. The shop will confirm in the chat.',
        ],
      },
      {
        q: 'How do I pay?',
        a: ['You pay the shop directly, in the way you and the shop agree. The app does not take payment for orders.'],
      },
      {
        q: 'Why is a shop list greyed out?',
        a: [
          "The shop's Premium subscription is not active, so its priced list is unavailable for now. It opens again by itself when the shop renews.",
        ],
      },
      {
        q: 'Who delivers my order?',
        a: ['You collect it from the shop, or agree delivery with the shop. See the Delivery Policy.'],
      },
      {
        q: 'Something was wrong with my order.',
        a: [`Contact the shop first. If you cannot resolve it, write to us at ${EMAIL}.`],
      },
    ],
  },
  {
    title: 'Chat and calls',
    questions: [
      {
        q: 'Why can I not see my contacts?',
        a: [
          'Allow contacts access in your phone settings. Only contacts who have installed the app appear; you can invite the others.',
        ],
      },
      {
        q: 'Calls do not connect, or the other person cannot hear me.',
        a: [
          'Allow microphone access (and camera access for video calls) in your phone settings, and check your internet connection.',
        ],
      },
      {
        q: 'Can anyone else read my messages?',
        a: [
          'The text of one-to-one and group messages is end-to-end encrypted: it is locked on your phone and opened only on the phones of the people in the chat, so we cannot read it. Group calls are end-to-end encrypted too. Calls are not recorded.',
          'Photos, videos and files you send are stored on our servers behind short-lived links, and price lists are not end-to-end encrypted. See the Privacy Policy.',
        ],
      },
      {
        q: 'How do group chats work?',
        a: [
          'Open the menu on the chats screen and choose "New group". Name the group and pick people from your contacts. You become its admin.',
          `Admins can rename the group, add or remove people, and make other people admins, from Group info. Anyone can leave. A group can have up to ${LIMITS.groupMaxMembers} people.`,
          `Voice and video calls are available in groups of up to ${LIMITS.groupCallMaxMembers} people. In bigger groups the call buttons are not shown.`,
        ],
      },
      {
        q: 'How do I stop photos and videos downloading by themselves?',
        a: [
          'Open Settings, then Storage and data. Choose "When using mobile data", "When connected on Wi-Fi" or "When roaming", and untick what should not download by itself. Those items then show as "Tap to download" in chats.',
        ],
      },
      {
        q: 'How do I block someone?',
        a: [
          'Open the chat, tap the menu (⋮) at the top and choose "Block". Blocked contacts are listed in Settings, under Privacy & Security, where you can unblock them.',
        ],
      },
      {
        q: 'I got a message from a number I do not know. What can I do?',
        a: [
          'Open the chat, tap the menu (⋮) at the top and choose "Report". Choose a reason, and choose "Report and block" if you do not want to hear from them again.',
          'Chats from numbers that are not in your contacts show a notice at the top with the same option.',
        ],
      },
    ],
  },
  {
    title: 'Stories, your own chat and backup',
    questions: [
      {
        q: 'Who can see my story?',
        a: [
          'You choose, from your contacts. A story shows only when you both have each other\'s number saved, and it disappears after 24 hours. Your own story shows you who has viewed it.',
        ],
      },
      {
        q: 'What is the chat called "You"?',
        a: [
          'It is a chat with yourself, for messages, tasks with reminders, notes, passwords and dues. It is kept on your phone and is never sent to our servers. If chat backup is on, it is included in your encrypted Google Drive backup.',
        ],
      },
      {
        q: 'How do I back up my chats and get them back?',
        a: [
          'Open Settings, then Chat backup, and connect your Google account. Choose daily, weekly or monthly, or back up whenever you like. The backup is encrypted on your phone and saved in your own Google Drive.',
          'On a new phone, sign in with the same number and the same Google account. The app offers to restore your backup.',
        ],
      },
    ],
  },
  {
    title: 'Your account',
    questions: [
      {
        q: 'How do I change my name, email or photo?',
        a: ['Open Settings, then Account.'],
      },
      {
        q: 'How do I delete my account?',
        a: [
          'In the app, open Settings, then Account, then "Delete my account", and choose "Delete" in the pop-up that asks you to confirm. See the Delete My Account page for what is deleted.',
        ],
      },
      {
        q: 'What is the difference between a Normal and a Premium account?',
        a: [
          'Every account starts as Normal: chats, calls, groups, stories and ordering from shops, all free.',
          'Premium is the paid plan for shop owners. It adds price lists that customers can order from. Your current plan is shown in Settings, under Subscription.',
        ],
      },
    ],
  },
];

// Delete My Account
export const DELETION = {
  inApp: [
    'Open Settings, then Account, then "Delete my account".',
    'Read what will be deleted, then tap "Delete my account".',
    'A pop-up tells you that all your data will be permanently deleted. Choose "Delete" to go ahead, or "Cancel" to keep your account. Once you choose "Delete", the account is deleted straight away and cannot be restored.',
  ],
  steps: [
    `Send an email to ${EMAIL} with the subject "Delete my account".`,
    'Include the mobile number registered with the app.',
    'We will confirm that the number is yours, usually by sending a code or calling that number.',
    `We delete the account within ${SUPPORT.deletionWithinDays} days and email you when it is done.`,
  ],
  deleted: [
    'Your profile: name, mobile number, email address and profile photo.',
    'Your login sessions and notification token.',
    'Your saved delivery addresses, and your name, number and address on orders you placed with shops. Orders still in progress are cancelled. If an amount is still to be settled with a shop, the shop keeps your name and number in its accounts.',
    'Your record as an employee of a shop. Orders you had not delivered yet go back to the shop.',
    'Your shop, if you have one: its details, products, stock, customers and employees. Orders still in progress are cancelled. Its bills are kept, without customer details.',
    'Lists you created, including their pictures, and your place on lists shared with you.',
    'Your Premium subscription is cancelled so you are not charged again.',
    'Your place in groups, and the sealed group keys held for you on our servers.',
    'Undelivered messages: anything still waiting on our servers to be delivered to you is discarded and will not be delivered later.',
    'Messages you sent that are still stored on our servers, and the files attached to them.',
    'Undecrypted messages: messages on your phone that you have not opened yet are removed from the phone with the rest of its app data. Your encryption keys are deleted at the same time, so those messages can never be opened afterwards, by you or by anyone else, including us.',
    'Your encryption keys held on our servers.',
  ],
  kept: [
    'Payment and tax records for Premium subscriptions, for the period the law requires.',
    'Records we must keep to respond to a legal request or to resolve an open complaint.',
    'Reports made about a user, which are kept so that we can keep other people safe.',
    'Messages, files and orders already delivered to other people, which remain on their phones. We cannot remove them from their phones.',
    'Messages other people sent in a group you were in stay with the remaining members of the group.',
  ],
};
