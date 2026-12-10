/**
 * All the words on screen. To change wording, edit it here.
 */

const en = {
  // join page
  joinTitle: "Join our rewards club",
  joinIntro: "Free to join. Tap your phone at the counter each visit to collect a stamp.",
  joinGift: "You get {n} free stamp just for joining.",
  rewardIs: "Reward",
  stampsToReward: "Collect {n} stamps",
  yourName: "First name",
  yourPhone: "Phone number",
  smsOptIn: "Text me reminders and offers (you can stop any time by replying STOP)",
  joinButton: "Join and get my card",
  alreadyMember: "You're already a member here.",
  viewMyCard: "View my card",
  privacyNote: "We only use your number for this shop's rewards. We never sell it.",
  // card
  yourCard: "Your rewards card",
  hi: "Hi {name}!",
  stampsOf: "{have} of {need} stamps",
  moreToGo: "{n} more to your reward",
  rewardReady: "Your reward is ready! Show this screen to staff.",
  showStaff: "Staff can scan this code",
  orCode: "or type member code",
  addApple: "Add to Apple Wallet",
  addGoogle: "Add to Google Wallet",
  walletSoon: "Coming soon: in the demo the card lives on this page. Bookmark it or add it to your home screen.",
  stampAdded: "Stamp added! Thanks for visiting.",
  cooldown: "You already got a stamp just now. Try again in {n} min.",
  cardFull: "Your card is full: ask staff for your reward.",
  rewardsSoFar: "Rewards earned so far: {n}",
  tapHint: "Next visit: tap your phone on the {brand} stand at the counter.",
  // staff
  staffTitle: "Staff screen",
  enterPin: "Enter the staff PIN",
  pin: "PIN",
  unlock: "Unlock",
  wrongPin: "Wrong PIN. Try again.",
  scanCard: "Scan customer's card",
  startCamera: "Start camera",
  stopCamera: "Stop camera",
  cameraHelp: "Point the camera at the QR code on the customer's phone.",
  cameraError: "Camera not available. Type the member code instead.",
  memberCode: "Member code",
  find: "Find",
  notFound: "No customer with that code at this shop.",
  addStamp: "Add stamp",
  redeem: "Give reward and reset card",
  redeemed: "Reward given! Card reset to 0.",
  stamped: "Stamp added.",
  done: "Done, next customer",
  lockScreen: "Lock",
  member: "Member since {date}",
  // owner
  ownerTitle: "Owner dashboard",
  enterOwnerPin: "Enter the owner PIN",
  members: "Members",
  newThisWeek: "New this week",
  stampsThisWeek: "Visits this week",
  visits30: "Visits (30 days)",
  rewards30: "Rewards given (30 days)",
  rewardsReady: "Rewards waiting",
  returning: "Came back 2+ times",
  tapShare: "Stamps by phone tap",
  last14: "Visits per day, last 14 days",
  recent: "Recent activity",
  evJoin: "joined",
  evStamp: "got a stamp",
  evRedeem: "used a reward",
  viaTap: "tap",
  viaStaff: "staff",
  links: "Links for this shop",
  linkJoin: "Join page (put on the QR poster)",
  linkTap: "Tap link (write onto the NFC sticker)",
  linkStaff: "Staff screen",
  // common
  back: "Back",
  shopNotFound: "Shop not found.",
  cardNotFound: "Card not found.",
};

export type Dict = typeof en;

export async function getDict(): Promise<{ t: Dict }> {
  return { t: en };
}

/** Fill in {placeholders}: fill("Hi {name}", { name: "Kev" }) -> "Hi Kev" */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}
