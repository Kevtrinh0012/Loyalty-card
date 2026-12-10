/**
 * All the words on screen, in English and Vietnamese.
 * To change wording, edit it here. Both languages must have the same keys.
 */
import { cookies } from "next/headers";

export type Lang = "en" | "vi";

const en = {
  langName: "English",
  switchTo: "Tiếng Việt",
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

const vi: Dict = {
  langName: "Tiếng Việt",
  switchTo: "English",
  joinTitle: "Tham gia chương trình tích điểm",
  joinIntro: "Miễn phí. Mỗi lần ghé, chạm điện thoại tại quầy để nhận một dấu.",
  joinGift: "Bạn được tặng {n} dấu khi tham gia.",
  rewardIs: "Phần quà",
  stampsToReward: "Tích đủ {n} dấu",
  yourName: "Tên",
  yourPhone: "Số điện thoại",
  smsOptIn: "Nhắn tin cho tôi về ưu đãi (trả lời STOP để ngừng bất cứ lúc nào)",
  joinButton: "Tham gia và nhận thẻ",
  alreadyMember: "Bạn đã là thành viên ở đây.",
  viewMyCard: "Xem thẻ của tôi",
  privacyNote: "Số điện thoại chỉ dùng cho chương trình của tiệm. Chúng tôi không bao giờ bán thông tin.",
  yourCard: "Thẻ tích điểm của bạn",
  hi: "Chào {name}!",
  stampsOf: "{have} / {need} dấu",
  moreToGo: "Còn {n} dấu nữa để nhận quà",
  rewardReady: "Bạn đã đủ dấu! Đưa màn hình này cho nhân viên.",
  showStaff: "Nhân viên quét mã này",
  orCode: "hoặc nhập mã thành viên",
  addApple: "Thêm vào Apple Wallet",
  addGoogle: "Thêm vào Google Wallet",
  walletSoon: "Sắp có: trong bản demo, thẻ nằm trên trang này. Hãy lưu trang hoặc thêm vào màn hình chính.",
  stampAdded: "Đã thêm dấu! Cảm ơn bạn đã ghé.",
  cooldown: "Bạn vừa nhận dấu rồi. Thử lại sau {n} phút.",
  cardFull: "Thẻ đã đủ dấu: hãy nhờ nhân viên đổi quà.",
  rewardsSoFar: "Số quà đã nhận: {n}",
  tapHint: "Lần sau: chạm điện thoại vào bảng {brand} ở quầy.",
  staffTitle: "Màn hình nhân viên",
  enterPin: "Nhập mã PIN nhân viên",
  pin: "Mã PIN",
  unlock: "Mở khóa",
  wrongPin: "Sai mã PIN. Vui lòng thử lại.",
  scanCard: "Quét thẻ khách hàng",
  startCamera: "Bật camera",
  stopCamera: "Tắt camera",
  cameraHelp: "Hướng camera vào mã QR trên điện thoại của khách.",
  cameraError: "Không mở được camera. Hãy nhập mã thành viên.",
  memberCode: "Mã thành viên",
  find: "Tìm",
  notFound: "Không có khách nào với mã này ở tiệm.",
  addStamp: "Thêm dấu",
  redeem: "Đổi quà và làm mới thẻ",
  redeemed: "Đã đổi quà! Thẻ về 0.",
  stamped: "Đã thêm dấu.",
  done: "Xong, khách tiếp theo",
  lockScreen: "Khóa",
  member: "Thành viên từ {date}",
  ownerTitle: "Trang chủ tiệm",
  enterOwnerPin: "Nhập mã PIN chủ tiệm",
  members: "Thành viên",
  newThisWeek: "Mới tuần này",
  stampsThisWeek: "Lượt ghé tuần này",
  visits30: "Lượt ghé (30 ngày)",
  rewards30: "Quà đã đổi (30 ngày)",
  rewardsReady: "Quà đang chờ",
  returning: "Quay lại từ 2 lần",
  tapShare: "Dấu nhận bằng chạm điện thoại",
  last14: "Lượt ghé mỗi ngày, 14 ngày qua",
  recent: "Hoạt động gần đây",
  evJoin: "đã tham gia",
  evStamp: "nhận một dấu",
  evRedeem: "đã đổi quà",
  viaTap: "chạm",
  viaStaff: "nhân viên",
  links: "Đường dẫn của tiệm",
  linkJoin: "Trang tham gia (in lên poster QR)",
  linkTap: "Link chạm (ghi vào nhãn NFC)",
  linkStaff: "Màn hình nhân viên",
  back: "Quay lại",
  shopNotFound: "Không tìm thấy tiệm.",
  cardNotFound: "Không tìm thấy thẻ.",
};

const dicts: Record<Lang, Dict> = { en, vi };

export async function getLang(): Promise<Lang> {
  const value = (await cookies()).get("lang")?.value;
  return value === "vi" ? "vi" : "en";
}

export async function getDict(): Promise<{ lang: Lang; t: Dict }> {
  const lang = await getLang();
  return { lang, t: dicts[lang] };
}

/** Fill in {placeholders}: fill("Hi {name}", { name: "Kev" }) -> "Hi Kev" */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}
